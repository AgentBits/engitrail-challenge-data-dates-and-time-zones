import { expect, it } from "vitest";
import { nextDay } from "../src/orders-per-day";

it("nextDay steps over month ends, year ends and leap days", () => {
  expect(nextDay("2026-03-28")).toBe("2026-03-29");
  expect(nextDay("2026-03-31")).toBe("2026-04-01");
  expect(nextDay("2026-12-31")).toBe("2027-01-01");
  expect(nextDay("2028-02-28")).toBe("2028-02-29");
  expect(nextDay("2028-02-29")).toBe("2028-03-01");
});
