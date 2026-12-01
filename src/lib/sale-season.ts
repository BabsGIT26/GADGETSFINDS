/**
 * Seasonal copy switch for sale hubs and the homepage.
 *
 * Black Friday hub pages keep their URLs all year. During the sale window they
 * use "Black Friday" titles. After that window they use evergreen wording.
 * The pages revalidate every hour, so the switch happens without a redeploy.
 *
 * In 2026 the sale window ran through the end of Cyber Monday
 * (midnight Pacific on 1 December, 08:00 UTC). The holiday window that
 * follows is used for "Holiday Tech Deals" wording on the homepage.
 * Update these dates each year.
 */
export const SALE_SEASON_START = new Date('2026-11-01T07:00:00Z');
export const SALE_SEASON_END = new Date('2026-12-01T08:00:00Z');
export const HOLIDAY_SEASON_END = new Date('2027-01-02T08:00:00Z');

export function isSaleSeason(now: Date = new Date()): boolean {
  return now >= SALE_SEASON_START && now < SALE_SEASON_END;
}

export function isHolidaySeason(now: Date = new Date()): boolean {
  return now >= SALE_SEASON_END && now < HOLIDAY_SEASON_END;
}

export type SeasonCopy = { title: string; heading: string; intro: string; listName: string };

export function seasonCopy<T extends object = SeasonCopy>(sale: T, evergreen: T, now: Date = new Date()): T {
  return isSaleSeason(now) ? sale : evergreen;
}
