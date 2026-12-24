/**
 * Tests: Format
 * Checks date and time display helpers.
 */

import { describe, expect, it } from "vitest";
import { dmy, fmtTime, longDate, pad } from "./format";

describe("format helpers", () => {
  it("adds a leading zero", () => {
    expect(pad(5)).toBe("05");
    expect(pad(12)).toBe("12");
  });
  it("converts 24 hour time to 12 hour time", () => {
    expect(fmtTime("00:05")).toBe("12:05 AM");
    expect(fmtTime("09:30")).toBe("9:30 AM");
    expect(fmtTime("12:00")).toBe("12:00 PM");
    expect(fmtTime("17:45")).toBe("5:45 PM");
  });
  it("formats dates", () => {
    expect(dmy("2026-12-23")).toBe("23/12/2026");
    expect(longDate("2026-12-23")).toBe("23 Dec 2026");
  });
});
