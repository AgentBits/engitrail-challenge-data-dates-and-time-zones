// Orders per day, in the business's own time zone.
//
// Build the four functions that throw "isn't built yet". Each one is small: read the hints above it.
//
// One rule runs through all of them: never use the Date methods that read the computer's own
// time zone (getDate, getHours, getDay, toDateString, toLocaleDateString without a timeZone...).
// The computer running your code could be anywhere. The business's zone is the timeZone you're
// given, an IANA name such as "Europe/London" or "America/New_York".

/** One order from the shop's export. */
export type Order = {
  orderId: string;
  /**
   * When the order was placed. Either a full timestamp with an offset
   * ("2026-03-29T09:15:00Z", "2026-03-29T10:15:00+01:00") or, for old phone orders, a date only
   * ("2026-03-29").
   */
  orderedAt: string;
};

/** How many orders were placed on one local calendar day ("YYYY-MM-DD"). */
export type DayCount = { day: string; orders: number };

/**
 * Turns an ISO 8601 timestamp with an offset into the exact instant it names.
 *
 * Accepts "YYYY-MM-DDTHH:MM", optionally with ":SS" and ":SS.fff" (any number of fraction digits
 * from 1 to 9), followed by "Z" or an offset "+HH:MM" / "-HH:MM".
 *
 * Throws an Error whose message contains:
 * - `has no offset` when the value is a date and time with nothing after the time
 *   ("2026-03-29T10:00:00"): we can't know which instant it means, so we refuse to guess;
 * - `isn't a valid timestamp` for anything else that doesn't fit, including dates and times that
 *   don't exist ("2026-02-30T10:00:00Z", "2026-03-29T24:30:00Z").
 *
 * Hints:
 * - A regular expression with groups for year, month, day, hour, minute, second, fraction and
 *   offset does most of the work. Test the "no offset" shape before giving up on the value.
 * - Date.UTC(year, month - 1, day, hour, minute, second, ms) gives milliseconds for a time *as if
 *   it were UTC*. Then take the offset away: 10:15+01:00 is 09:15 in UTC.
 * - To check that a date exists, build it with Date.UTC and see whether getUTCDate() (the UTC
 *   getter is fine) comes back as the same day. 30 February rolls over to 2 March.
 */
export function parseTimestamp(text: string): Date {
  void text;
  throw new Error("parseTimestamp isn't built yet");
}

/**
 * The calendar day ("YYYY-MM-DD") that an instant falls on in a time zone.
 *
 * Hints:
 * - new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit",
 *   day: "2-digit" }) knows every zone's daylight-saving rules.
 * - formatToParts(instant) gives you the year, month and day as separate parts, so you don't
 *   have to trust how a locale lays them out.
 * - Don't add a fixed number of hours: London is UTC+0 in winter and UTC+1 in summer, and the
 *   change happens in the middle of the night.
 */
export function localDay(instant: Date, timeZone: string): string {
  void instant;
  void timeZone;
  throw new Error("localDay isn't built yet");
}

/**
 * The local day an order belongs to.
 *
 * - A date-only value ("2026-03-29") is already a calendar day: return it as it is, whatever the
 *   zone. (new Date("2026-03-29") would treat it as midnight UTC, which is the day before in
 *   New York. Don't let that happen.) It must still be a real date, or throw
 *   `isn't a valid timestamp`.
 * - Anything else goes through parseTimestamp and then localDay.
 */
export function dayOf(orderedAt: string, timeZone: string): string {
  void orderedAt;
  void timeZone;
  throw new Error("dayOf isn't built yet");
}

/**
 * Counts orders per local day in the business's time zone.
 *
 * - The result is sorted by day, oldest first.
 * - Every day from the first order's day to the last order's day is listed, including days with
 *   no orders ({ day, orders: 0 }).
 * - No orders at all gives [].
 *
 * Hints:
 * - A Map from day to count, then walk from the smallest day to the largest with nextDay.
 * - "YYYY-MM-DD" strings sort correctly as plain text.
 */
export function countOrdersPerDay(orders: readonly Order[], timeZone: string): DayCount[] {
  void orders;
  void timeZone;
  throw new Error("countOrdersPerDay isn't built yet");
}

/**
 * Given: the calendar day after `day` ("2026-02-28" -> "2026-03-01").
 *
 * A calendar day has no time zone, so this works in UTC, where every day is 24 hours long.
 */
export function nextDay(day: string): string {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, date + 1)).toISOString().slice(0, 10);
}
