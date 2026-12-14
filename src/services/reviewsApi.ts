import { REVIEWS_WEBAPP_URL } from '../config/reviewsConfig';
import { PASS_REVIEWS, type PassReview } from '../data/oasisData';

const LOCAL_STORAGE_KEY = 'oasis_guest_reviews_v1';

export interface NewReviewInput {
  guestName: string;
  orderSummary: string;
  rating: number;
  quote: string;
  footerMeta: string;
}

export interface SubmitReviewResult {
  review: PassReview;
  syncedToSheet: boolean;
}

const TILT_SEQUENCE = [-2.1, 1.7, -1.5, 2.0, -1.8, 1.4];

function assignTilt(index: number): number {
  return TILT_SEQUENCE[index % TILT_SEQUENCE.length];
}

function formatLocalTimestamp(date: Date): string {
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const day = days[date.getDay()];
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${hh}:${mm}`;
}

function normalizeQuote(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('“') || trimmed.startsWith('"')) return trimmed;
  return `“${trimmed}”`;
}

export function isRemoteReviewsEnabled(): boolean {
  return REVIEWS_WEBAPP_URL.length > 0;
}

export function loadLocalGuestReviews(): PassReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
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

function saveLocalGuestReview(review: PassReview): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = loadLocalGuestReviews().filter(
      (r) => r.ticketId !== review.ticketId,
    );
    window.localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([review, ...existing].slice(0, 25)),
    );
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function mergeReviews(
  remoteReviews: PassReview[],
  localReviews: PassReview[],
): PassReview[] {
  const seen = new Set<string>();
  const merged: PassReview[] = [];

  const pushUnique = (item: PassReview) => {
    const dedupeKey = `${item.guestName.toLowerCase()}::${item.quote.toLowerCase()}`;
    if (seen.has(dedupeKey)) return;
    seen.add(dedupeKey);
    merged.push({
      ...item,
      tiltDeg: item.tiltDeg || assignTilt(merged.length),
    });
  };

  // Show live Google Sheet reviews first, then locally submitted reviews, then curated defaults
  remoteReviews.forEach(pushUnique);
  localReviews.forEach(pushUnique);
  PASS_REVIEWS.forEach(pushUnique);

  return merged;
}

export async function fetchSharedReviews(): Promise<PassReview[]> {
  if (!REVIEWS_WEBAPP_URL) return [];

  const response = await fetch(REVIEWS_WEBAPP_URL, {
    method: 'GET',
    redirect: 'follow',
  });
  if (!response.ok) {
    throw new Error(`Reviews fetch failed (${response.status})`);
  }
  const data = (await response.json()) as {
    ok?: boolean;
    reviews?: Array<Omit<PassReview, 'tiltDeg'>>;
  };

  if (!data?.ok || !Array.isArray(data.reviews)) return [];

  return data.reviews.map((item, idx) => ({
    ticketId: item.ticketId || `GUEST #${idx + 1}`,
    timestamp: item.timestamp || 'RECENT',
    guestName: item.guestName,
    orderSummary: item.orderSummary || 'Oasis Cafe & Restro',
    rating: Math.max(1, Math.min(5, Number(item.rating) || 5)),
    quote: normalizeQuote(item.quote),
    footerMeta: item.footerMeta || 'Verified Guest · Boring Road',
    tiltDeg: assignTilt(idx),
  }));
}

export async function submitGuestReview(
  input: NewReviewInput,
): Promise<SubmitReviewResult> {
  const cleanName = input.guestName.trim().slice(0, 60);
  const cleanOrder = (input.orderSummary.trim() || 'Dine-in Visit').slice(0, 80);
  const cleanQuote = normalizeQuote(input.quote.trim().slice(0, 320));
  const cleanMeta = (
    input.footerMeta.trim() || 'Dine-in · Boring Road'
  ).slice(0, 60);
  const cleanRating = Math.max(1, Math.min(5, Math.round(input.rating)));

  const localFallback: PassReview = {
    ticketId: `GUEST #${Math.floor(20 + Math.random() * 79)}`,
    timestamp: formatLocalTimestamp(new Date()),
    guestName: cleanName,
    orderSummary: cleanOrder,
    rating: cleanRating,
    quote: cleanQuote,
    footerMeta: cleanMeta,
    tiltDeg: assignTilt(Math.floor(Math.random() * TILT_SEQUENCE.length)),
  };

  if (!REVIEWS_WEBAPP_URL) {
    saveLocalGuestReview(localFallback);
    return { review: localFallback, syncedToSheet: false };
  }

  try {
    // Use text/plain so Apps Script accepts cross-origin POST cleanly without CORS preflight
    const res = await fetch(REVIEWS_WEBAPP_URL, {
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
    });

    if (res.ok) {
      const payload = (await res.json()) as {
        ok?: boolean;
        review?: Omit<PassReview, 'tiltDeg'>;
      };
      if (payload?.ok && payload.review) {
        const synced: PassReview = {
          ...payload.review,
          tiltDeg: localFallback.tiltDeg,
        };
        saveLocalGuestReview(synced);
        return { review: synced, syncedToSheet: true };
      }
    }
  } catch {
    // Fall back gracefully to local save so the guest never loses their review
  }

  saveLocalGuestReview(localFallback);
  return { review: localFallback, syncedToSheet: false };
}
