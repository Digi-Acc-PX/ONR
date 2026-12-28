import { describe, expect, it } from "vitest";
import { visitDate } from "@/lib/nandana/visit-dates";

describe("weekend visit dates", () => {
  const monday = new Date("2026-12-28T06:00:00Z");

  it("gives the coming Saturday and Sunday", () => {
    expect(visitDate("saturday_morning", monday)).toBe("Sat, 2 Jan");
    expect(visitDate("sunday_morning", monday)).toBe("Sun, 3 Jan");
  });

  it("never offers today, going by the date in India", () => {
    // Friday evening in London is already Saturday in Hyderabad.
    expect(visitDate("saturday_afternoon", new Date("2027-01-01T20:00:00Z"))).toBe("Sat, 9 Jan");
  });

  it("leaves calls without a date", () => {
    expect(visitDate("advisor_call", monday)).toBe("");
  });
});
