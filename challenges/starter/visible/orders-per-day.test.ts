import { expect, it } from "vitest";
import { countOrdersPerDay, parseTimestamp } from "../../../src/orders-per-day";

it("counts orders per day in London, with empty days filled in", () => {
  const orders = [
    { orderId: "A1", orderedAt: "2026-01-14T09:00:00Z" },
    { orderId: "A2", orderedAt: "2026-01-12T16:45:00Z" },
    { orderId: "A3", orderedAt: "2026-01-14T21:30:00Z" },
  ];
  expect(countOrdersPerDay(orders, "Europe/London")).toEqual([
    { day: "2026-01-12", orders: 1 },
    { day: "2026-01-13", orders: 0 },
    { day: "2026-01-14", orders: 2 },
  ]);
});

it("uses the business's zone, not UTC, to pick the day", () => {
  // 02:30 UTC on 15 January is still the evening of 14 January in New York.
  const orders = [{ orderId: "B1", orderedAt: "2026-01-15T02:30:00Z" }];
  expect(countOrdersPerDay(orders, "America/New_York")).toEqual([{ day: "2026-01-14", orders: 1 }]);
});

it("refuses a timestamp with no offset", () => {
  expect(() => parseTimestamp("2026-01-14T09:00:00")).toThrow("has no offset");
});
