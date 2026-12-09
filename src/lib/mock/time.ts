const COLOMBO_OFFSET_MS = 5.5 * 3600_000;

/**
 * Sample publish times are offsets from one fixed moment (set in next.config.ts), never from
 * "now": a real published_at does not move when a page is rebuilt. The database replaces this.
 */
const anchor = Date.parse(process.env.MOCK_PUBLISH_ANCHOR!);

export const minutesAgo = (n: number) => new Date(anchor - n * 60_000);
export const hoursAgo = (n: number) => minutesAgo(n * 60);

/** Colombo wall-clock time on a day `daysBack` days before the anchor day. */
export function daysAgoAt(daysBack: number, hours: number, minutes = 0): Date {
  const c = new Date(anchor + COLOMBO_OFFSET_MS);
  return new Date(Date.UTC(c.getUTCFullYear(), c.getUTCMonth(), c.getUTCDate() - daysBack, hours, minutes) - COLOMBO_OFFSET_MS);
}
