import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, 'public', 'images', 'brand');

const BG = { r: 75, g: 40, b: 0 };
const FG = { r: 242, g: 165, b: 93 };
const DV_R = FG.r - BG.r;
const DV_G = FG.g - BG.g;
const DV_B = FG.b - BG.b;
const DENOM = DV_R * DV_R + DV_G * DV_G + DV_B * DV_B;

async function extractLinearAlphaLogo(inputBuffer, targetColor, outPath) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    let t =
      ((r - BG.r) * DV_R + (g - BG.g) * DV_G + (b - BG.b) * DV_B) / DENOM;
    if (t < 0.06) t = 0;
    else if (t > 0.94) t = 1;

    out[i] = targetColor.r;
    out[i + 1] = targetColor.g;
    out[i + 2] = targetColor.b;
    out[i + 3] = Math.round(t * 255);
  }

  await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim()
    .png()
    .toFile(outPath);
}

async function main() {
  await fs.mkdir(BRAND_DIR, { recursive: true });

  const ESPRESSO = { r: 75, g: 40, b: 0 };
  const GOLD = { r: 242, g: 165, b: 93 };

  // 1. Horizontal logo from Asset 8300.jpg
  const horizBuf = await sharp(path.join(ROOT, 'Asset 8300.jpg'), {
    limitInputPixels: false,
  })
    .resize({ width: 1400 })
    .toBuffer();

  await extractLinearAlphaLogo(
    horizBuf,
    ESPRESSO,
    path.join(BRAND_DIR, 'logo-horizontal-espresso.png'),
  );
  await extractLinearAlphaLogo(
    horizBuf,
    GOLD,
    path.join(BRAND_DIR, 'logo-horizontal-gold.png'),
  );

  // 2. Stacked logo + Chef Mark icon from Asset 9300.jpg
  const stackedBuf = await sharp(path.join(ROOT, 'Asset 9300.jpg'), {
    limitInputPixels: false,
  })
    .resize(1000, 1000)
    .toBuffer();

  await extractLinearAlphaLogo(
    stackedBuf,
    ESPRESSO,
    path.join(BRAND_DIR, 'logo-stacked-espresso.png'),
  );
  await extractLinearAlphaLogo(
    stackedBuf,
    GOLD,
    path.join(BRAND_DIR, 'logo-stacked-gold.png'),
  );

  // Chef bust sits cleanly in the top 56% of the square Asset 9300.jpg
  const chefOnlyBuf = await sharp(stackedBuf)
    .extract({ left: 0, top: 0, width: 1000, height: 550 })
    .toBuffer();

  await extractLinearAlphaLogo(
    chefOnlyBuf,
    ESPRESSO,
    path.join(BRAND_DIR, 'chef-mark-espresso.png'),
  );
  await extractLinearAlphaLogo(
    chefOnlyBuf,
    GOLD,
    path.join(BRAND_DIR, 'chef-mark-gold.png'),
  );

  const files = await fs.readdir(BRAND_DIR);
  for (const f of files) {
    const meta = await sharp(path.join(BRAND_DIR, f)).metadata();
    console.log(`${f}: ${meta.width}x${meta.height}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
