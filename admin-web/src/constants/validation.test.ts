/**
 * Tests: Validation
 * Checks the email pattern.
 */

import { describe, expect, it } from "vitest";
import { EMAIL_PATTERN } from "./validation";

describe("EMAIL_PATTERN", () => {
  it.each(["a@b.com", "first.last@company.co.in"])("accepts %s", (v) => {
    expect(EMAIL_PATTERN.test(v)).toBe(true);
  });
  it.each(["", "a@b", "a b@c.com", "@b.com", "a@.com"])("rejects '%s'", (v) => {
    expect(EMAIL_PATTERN.test(v)).toBe(false);
  });
});
