/**
 * Free Google Sheets + Apps Script Web App endpoint for shared public guest reviews.
 *
 * Leave empty to run immediately in local-preview mode (saved in browser localStorage).
 * Paste your deployed Google Apps Script Web App URL (ending in /exec) here — or set
 * VITE_REVIEWS_API_URL in your build environment — to sync reviews live across all visitors.
 *
 * Full 2-minute setup guide: google-apps-script/README.md
 */
export const REVIEWS_WEBAPP_URL: string = (
  import.meta.env.VITE_REVIEWS_API_URL ?? ''
).trim();
