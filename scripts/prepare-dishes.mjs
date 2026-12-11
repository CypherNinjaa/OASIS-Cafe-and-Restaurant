import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images', 'dishes');
const MAP_PATH = path.join(ROOT, 'scripts', 'dish-sources.json');

/**
 * Cuts out a perfectly centered overhead round ceramic plate with zero
 * baked-in studio shadow crescents:
 * 1. Flood-fills studio white + neutral grey floor shadows (low chroma, bright)
 *    from the outer edges up to the stoneware ceramic rim.
 * 2. Fits the exact circle (cx, cy, R) to the non-shadow rim boundary using
 *    median radial distance across 360 rays so any remaining soft shadow bulge
 *    outside the circular rim is cleanly trimmed with a smooth 2px anti-aliased edge.
 */
async function cutOutPlate(srcPath, outPath) {
  const SIZE = 900;
  const { data, info } = await sharp(srcPath)
    .resize(SIZE, SIZE, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const total = w * h;
  const initCx = w / 2;
  const initCy = h / 2;

  function isStudioBgOrShadow(idx) {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = (r + g + b) / 3;
    const chroma = max - min;
    // White studio floor OR soft neutral grey drop shadow outside the warm/dark stoneware rim
    return (min > 224 && chroma < 24) || (lum > 188 && chroma < 14);
  }

  // Flood fill from all 4 borders
  const isBg = new Uint8Array(total);
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  const guardRadiusSq = (0.28 * w) ** 2;

  function trySeed(x, y) {
    const idx = y * w + x;
    if (!visited[idx] && isStudioBgOrShadow(idx)) {
      visited[idx] = 1;
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  }

  for (let x = 0; x < w; x++) {
    trySeed(x, 0);
    trySeed(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    trySeed(0, y);
    trySeed(w - 1, y);
  }

  const dirs = [-1, 1, -w, w];
  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    for (let d = 0; d < 4; d++) {
      const nIdx = idx + dirs[d];
      if (d === 0 && x === 0) continue;
      if (d === 1 && x === w - 1) continue;
      if (nIdx < 0 || nIdx >= total || visited[nIdx]) continue;

      const nx = nIdx % w;
      const ny = (nIdx - nx) / w;
      if ((nx - initCx) ** 2 + (ny - initCy) ** 2 < guardRadiusSq) continue;

      if (isStudioBgOrShadow(nIdx)) {
        visited[nIdx] = 1;
        isBg[nIdx] = 1;
        queue[tail++] = nIdx;
      }
    }
  }

  // Estimate tight plate bounding box using upper-left & clean cardinal rays (avoiding bottom-right shadow)
  const rayRadii = [];
  const edgePts = [];
  for (let deg = 0; deg < 360; deg += 2) {
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    // Walk inward from border to find first non-bg pixel
    for (let r = Math.floor(w * 0.49); r > w * 0.25; r--) {
      const px = Math.round(initCx + cos * r);
      const py = Math.round(initCy + sin * r);
      if (px < 0 || px >= w || py < 0 || py >= h) continue;
      if (!isBg[py * w + px]) {
        edgePts.push({ deg, r, px, py });
        // Upper-left half (135° to 315°) is shadow-free under standard top-left studio lighting
        if (deg >= 145 && deg <= 325) {
          rayRadii.push(r);
        }
        break;
      }
    }
  }

  // Refine circle center using opposite ray pairs in clean regions (left/right & top/bottom)
  const findRay = (targetDeg) =>
    edgePts.find((p) => p.deg === targetDeg)?.r ?? w * 0.38;

  // Use clean top (270°) & left (180°) plus 25th-percentile radii to exclude any bottom-right shadow tail
  const allRadiiSorted = edgePts.map((p) => p.r).sort((a, b) => a - b);
  const cleanRadiiSorted =
    rayRadii.length > 20
      ? [...rayRadii].sort((a, b) => a - b)
      : allRadiiSorted;

  // Iterative algebraic circle fit on rays whose radius is within +-14px of the clean median
  const medR = cleanRadiiSorted[Math.floor(cleanRadiiSorted.length * 0.5)];
  const inliers = edgePts.filter((p) => Math.abs(p.r - medR) < 16);

  let cx = initCx;
  let cy = initCy;
  let radius = medR;

  if (inliers.length >= 40) {
    // Simple Gauss-Newton circle refinement (15 iterations)
    for (let iter = 0; iter < 15; iter++) {
      let sumX = 0;
      let sumY = 0;
      let sumR = 0;
      let sumCos = 0;
      let sumSin = 0;
      for (const pt of inliers) {
        const dx = pt.px - cx;
        const dy = pt.py - cy;
        const dist = Math.hypot(dx, dy) || 1;
        sumR += dist;
        sumCos += dx / dist;
        sumSin += dy / dist;
        sumX += pt.px;
        sumY += pt.py;
      }
      const n = inliers.length;
      radius = sumR / n;
      cx = (sumX - radius * sumCos) / n;
      cy = (sumY - radius * sumSin) / n;
    }
  } else {
    const rL = findRay(180);
    const rR = findRay(0);
    const rT = findRay(270);
    const rB = findRay(90);
    cx = initCx + (rR - rL) * 0.25;
    cy = initCy + (rB - rT) * 0.25;
    radius = medR;
  }

  // Pull radius inward by 2px so the cut sits cleanly on the stoneware rim edge with smooth 2.5px feather
  const rimR = radius - 2.0;
  const feather = 2.5;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const dist = Math.hypot(x - cx, y - cy);
      let a = 255;
      if (dist >= rimR + feather) {
        a = 0;
      } else if (dist > rimR - feather) {
        const t = (rimR + feather - dist) / (2 * feather);
        a = Math.round(Math.max(0, Math.min(1, t)) * 255);
      }
      if (isBg[idx]) {
        a = 0;
      }
      data[idx * 4 + 3] = a;
    }
  }

  const trimmedBuf = await sharp(data, {
    raw: { width: w, height: h, channels: 4 },
  })
    .trim({ threshold: 10 })
    .resize(720, 720, { fit: 'inside', kernel: sharp.kernel.lanczos3 })
    .png()
    .toBuffer();

  const meta = await sharp(trimmedBuf).metadata();
  const padLeft = Math.floor((800 - (meta.width ?? 720)) / 2);
  const padTop = Math.floor((800 - (meta.height ?? 720)) / 2);

  await sharp({
    create: {
      width: 800,
      height: 800,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: trimmedBuf, left: padLeft, top: padTop }])
    .png({ compressionLevel: 9 })
    .toFile(outPath);

  console.log(
    `Cut out ${path.basename(outPath)} | circle=(${cx.toFixed(1)}, ${cy.toFixed(1)}, r=${rimR.toFixed(1)}) -> 800x800`,
  );
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const rawMap = JSON.parse(await fs.readFile(MAP_PATH, 'utf8'));

  for (const [filename, srcPath] of Object.entries(rawMap)) {
    await cutOutPlate(srcPath, path.join(OUT_DIR, filename));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
