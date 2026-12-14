import { REVIEWS_WEBAPP_URL } from '../config/reviewsConfig';
import { PASS_REVIEWS, type PassReview } from '../data/oasisData';

const REMOTE_CACHE_KEY = 'oasis_reviews_remote_cache_v1';
const LEGACY_LOCAL_KEY = 'oasis_guest_reviews_v1';
const MIN_DISPLAY_TICKETS = 4;
const GET_TIMEOUT_MS = 8000;
const POST_TIMEOUT_MS = 12000;

export interface NewReviewInput {
  guestName: string;
  orderSummary: string;
  rating: number;
  quote: string;
  footerMeta: string;
}

export type SubmitReviewResult =
  | { ok: true; review: PassReview }
  | {
      ok: false;
      reason: 'offline' | 'timeout' | 'network' | 'server';
      message: string;
    };

const TILT_SEQUENCE = [-2.1, 1.7, -1.5, 2.0, -1.8, 1.4];

function assignTilt(index: number): number {
  return TILT_SEQUENCE[index % TILT_SEQUENCE.length];
}

function normalizeQuote(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('“') || trimmed.startsWith('"')) return trimmed;
  return `“${trimmed}”`;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

export function isRemoteReviewsEnabled(): boolean {
  return REVIEWS_WEBAPP_URL.length > 0;
}

export function loadCachedRemoteReviews(): PassReview[] {
  if (typeof window === 'undefined') return [];
  try {
    // Clean up legacy pre-sheet offline test key if present
    window.localStorage.removeItem(LEGACY_LOCAL_KEY);
    const raw = window.localStorage.getItem(REMOTE_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PassReview =>
        item &&
        typeof item.ticketId === 'string' &&
        typeof item.guestName === 'string' &&
        typeof item.quote === 'string',
    );
  } catch {
    return [];
  }
}

export function saveCachedRemoteReviews(reviews: PassReview[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      REMOTE_CACHE_KEY,
      JSON.stringify(reviews.slice(0, 40)),
    );
  } catch {
    // Ignore private-mode / storage quota failures
  }
}

/**
 * Combines live Google Sheet reviews with starter tickets cleanly:
 * - Live Sheet reviews always appear first.
 * - Once 4+ approved reviews exist in Google Sheets, only live Sheet reviews are displayed.
 * - While fewer than 4 exist (or while offline on first visit), starter tickets fill up to 4 cards.
 */
export function buildDisplayedReviews(remoteReviews: PassReview[]): PassReview[] {
  const seen = new Set<string>();
  const result: PassReview[] = [];

  const pushUnique = (item: PassReview) => {
    const dedupeKey = `${item.guestName.toLowerCase()}::${item.quote.toLowerCase()}`;
    if (seen.has(dedupeKey)) return;
    seen.add(dedupeKey);
    result.push({
      ...item,
      tiltDeg: item.tiltDeg || assignTilt(result.length),
    });
  };

  remoteReviews.forEach(pushUnique);

  if (result.length < MIN_DISPLAY_TICKETS) {
    for (const starter of PASS_REVIEWS) {
      if (result.length >= MIN_DISPLAY_TICKETS) break;
      pushUnique(starter);
    }
  }

  return result;
}

async function fetchSharedReviewsOnce(): Promise<PassReview[]> {
  const sep = REVIEWS_WEBAPP_URL.includes('?') ? '&' : '?';
  const url = `${REVIEWS_WEBAPP_URL}${sep}t=${Date.now()}`;

  const response = await fetchWithTimeout(
    url,
    { method: 'GET', redirect: 'follow' },
    GET_TIMEOUT_MS,
  );
  if (!response.ok) {
    throw new Error(`Reviews fetch failed (${response.status})`);
  }
  const data = (await response.json()) as {
    ok?: boolean;
    reviews?: Array<Omit<PassReview, 'tiltDeg'>>;
  };

  if (!data?.ok || !Array.isArray(data.reviews)) {
    throw new Error('Unexpected reviews response');
  }

  const parsed: PassReview[] = data.reviews.map((item, idx) => ({
    ticketId: item.ticketId || `GUEST #${idx + 1}`,
    timestamp: item.timestamp || 'RECENT',
    guestName: item.guestName,
    orderSummary: item.orderSummary || 'Oasis Cafe & Restro',
    rating: Math.max(1, Math.min(5, Number(item.rating) || 5)),
    quote: normalizeQuote(item.quote),
    footerMeta: item.footerMeta || 'Verified Guest · Boring Road',
    tiltDeg: assignTilt(idx),
  }));

  saveCachedRemoteReviews(parsed);
  return parsed;
}

/**
 * Fetches live reviews with an 8s timeout and 1 automatic retry for transient mobile blips.
 */
export async function fetchSharedReviews(): Promise<PassReview[]> {
  if (!REVIEWS_WEBAPP_URL) return [];
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('Offline');
  }

  try {
    return await fetchSharedReviewsOnce();
  } catch (firstErr) {
    await new Promise((resolve) => window.setTimeout(resolve, 1400));
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw firstErr;
    }
    return fetchSharedReviewsOnce();
  }
}

export async function submitGuestReview(
  input: NewReviewInput,
): Promise<SubmitReviewResult> {
  if (!REVIEWS_WEBAPP_URL) {
    return {
      ok: false,
      reason: 'server',
      message: 'Review service is not configured right now. Please try again later.',
    };
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      reason: 'offline',
      message:
        'You appear to be offline. Reconnect to the internet and tap Try again — your review is still saved in the form.',
    };
  }

  const cleanName = input.guestName.trim().slice(0, 60);
  const cleanOrder = (input.orderSummary.trim() || 'Dine-in Visit').slice(0, 80);
  const cleanQuote = normalizeQuote(input.quote.trim().slice(0, 320));
  const cleanMeta = (
    input.footerMeta.trim() || 'Dine-in · Boring Road'
  ).slice(0, 60);
  const cleanRating = Math.max(1, Math.min(5, Math.round(input.rating)));

  try {
    // text/plain avoids CORS preflight on Google Apps Script while still carrying JSON
    const res = await fetchWithTimeout(
      REVIEWS_WEBAPP_URL,
      {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          guestName: cleanName,
          orderSummary: cleanOrder,
          rating: cleanRating,
          quote: cleanQuote,
          footerMeta: cleanMeta,
        }),
        redirect: 'follow',
      },
      POST_TIMEOUT_MS,
    );

    if (!res.ok) {
      return {
        ok: false,
        reason: 'server',
        message:
          'Could not reach our guest book right now. Your text is safe — please tap Try again.',
      };
    }

    const payload = (await res.json()) as {
      ok?: boolean;
      error?: string;
      review?: Omit<PassReview, 'tiltDeg'>;
    };

    if (!payload?.ok || !payload.review) {
      return {
        ok: false,
        reason: 'server',
        message:
          payload?.error ||
          'Something went wrong while saving your review. Please tap Try again.',
      };
    }

    const synced: PassReview = {
      ...payload.review,
      quote: normalizeQuote(payload.review.quote),
      tiltDeg: assignTilt(0),
    };

    const existingCache = loadCachedRemoteReviews();
    saveCachedRemoteReviews([synced, ...existingCache]);

    return { ok: true, review: synced };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    if (isAbort) {
      return {
        ok: false,
        reason: 'timeout',
        message:
          'Your connection seems slow and the request timed out. Your review text is still here — please tap Try again.',
      };
    }
    return {
      ok: false,
      reason: 'network',
      message:
        'Connection interrupted before your review could be saved. Please check your internet and tap Try again.',
    };
  }
}
