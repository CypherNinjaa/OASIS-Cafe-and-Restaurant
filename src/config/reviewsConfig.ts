/**
 * Free Google Sheets + Apps Script Web App endpoint for shared public guest reviews.
 *
 * Uses VITE_REVIEWS_API_URL when provided (e.g. via .env.local or GitHub Actions),
 * falling back to Oasis Cafe & Restro's deployed Apps Script Web App URL.
 *
 * Full setup & moderation guide: google-apps-script/README.md
 */
const DEFAULT_REVIEWS_WEBAPP_URL =
  'https://script.google.com/macros/s/AKfycbwDTkRx5mJkvgafkJVoz_-p8ijpc9fHhJaP5yZx4PzJMV15BJdMK96F8IhCLJtN8L9KsA/exec';

export const REVIEWS_WEBAPP_URL: string = (
  import.meta.env.VITE_REVIEWS_API_URL || DEFAULT_REVIEWS_WEBAPP_URL
).trim();
