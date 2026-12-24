/**
 * Tests: Format
 * Checks the date display format.
 */

import { describe, expect, it } from "vitest";
import { formatDate } from "./format";

describe("formatDate", () => {
  it("shows day, short month and year", () => {
    expect(formatDate(new Date(2026, 11, 23))).toBe("23 Dec 2026");
  });
});
