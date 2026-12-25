// Server-side only. The holiday price is shown only when the backend says it
// can genuinely be bought (live Paddle, enrollment open). Anything else,
// including an unreachable backend, means "don't announce it".
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://backend.tresolv.online';

export async function getHolidayOffer() {
  // Local/preview builds only: show the offer to review the design.
  if (process.env.NEXT_PUBLIC_HOLIDAY_PREVIEW === 'true' && process.env.VERCEL_ENV !== 'production') {
    return { available: true, price_usd: 9, conversations: 50, preview: true };
  }
  try {
    const res = await fetch(`${API_URL}/api/v2/billing/offer`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return { available: false };
    return await res.json();
  } catch {
    return { available: false };
  }
}

// Seasonal styling and the $9 offer. Set NEXT_PUBLIC_HOLIDAY_THEME=false to retire it.
export const HOLIDAY_THEME = process.env.NEXT_PUBLIC_HOLIDAY_THEME !== 'false';
