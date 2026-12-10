# EngiTrail data challenge: Dates and time zones

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Beginner**.
Interview type: **coding**.

## The problem

A small shop in London sells online, and its sister shop in New York does the same. Every morning
someone looks at a chart of "orders per day". Twice a year the chart goes wrong: on the nights the
clocks change, orders jump to the wrong day, and a quiet Sunday looks busy. Old phone orders that
were typed in with only a date sometimes show up the day before.

The orders come from an export where `orderedAt` is either a full timestamp with an offset
(`2026-03-29T09:15:00Z`, `2026-03-29T10:15:00+01:00`) or, for phone orders, a date only
(`2026-03-29`).

Build the four functions in `src/orders-per-day.ts` that throw "isn't built yet". The hints in the
comments walk you through each one.

| Function                              | What it does                                                                                                                                                 |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `parseTimestamp(text)`                | Turns `YYYY-MM-DDTHH:MM`, optionally with `:SS` and a fraction, followed by `Z`, `+HH:MM` or `-HH:MM`, into the exact instant (a `Date`).                    |
| `localDay(instant, timeZone)`         | The calendar day, `YYYY-MM-DD`, that an instant falls on in a time zone such as `Europe/London`.                                                             |
| `dayOf(orderedAt, timeZone)`          | The day an order belongs to. A date-only value is that day, whatever the zone.                                                                               |
| `countOrdersPerDay(orders, timeZone)` | `[{ day, orders }]` sorted by day, with every day from the first order's day to the last order's day, including days with `orders: 0`. No orders gives `[]`. |

`nextDay(day)` is already written for you.

## Constraints

- No packages: use the built-in `Intl.DateTimeFormat` with a `timeZone` to find local days.
- Never use the `Date` methods that read the computer's own zone (`getDate`, `getHours`, `getDay`,
  `toDateString`, ...). The UTC ones (`getUTCDate`, `Date.UTC`) are fine. The computer that runs your
  code could be in any zone, and the tests are checked from more than one.
- Don't add a fixed number of hours for a zone: the offset changes with daylight saving.
- A timestamp with no offset (`2026-03-29T10:00:00`) is refused with an error whose message
  contains `has no offset`. Anything else that isn't a real timestamp or date (`yesterday`,
  `2026-02-30T10:00:00Z`, `2026-03-29T24:30:00Z`) is refused with `isn't a valid timestamp`.
- Never write answers into the code: EngiTrail checks it with other orders and other zones.

## Done means

- Orders are counted on their local day in the zone you're given, including on the 23-hour and
  25-hour days when the clocks change, in London and in New York.
- Offsets other than `Z` are read correctly, and a date-only value is never shifted to another day.
- Days are sorted, days with no orders are filled in, and no orders gives `[]`.
- Missing offsets and invalid values are refused with the errors above.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the functions
npm run typecheck
```

To check that your code doesn't depend on your computer's zone, run the tests as if you were in
another one:

```sh
TZ=Pacific/Auckland npm test
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
