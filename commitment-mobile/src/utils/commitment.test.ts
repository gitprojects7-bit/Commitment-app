/**
 * Tests: Commitment
 * Checks the defaults of a new commitment.
 */

import { describe, expect, it } from "vitest";
import { blank } from "./commitment";

describe("blank", () => {
  it("starts empty with the chosen type", () => {
    const c = blank("online");
    expect(c.type).toBe("online");
    expect(c.title).toBe("");
    expect(c.reminder).toBe("");
  });
  it("uses the default reminder and repeat settings", () => {
    const c = blank("task");
    expect(c.reminderMethod).toBe("Email");
    expect(c.reminderTiming).toBe("Before");
    expect(c.repeat).toBe("Does not repeat");
  });
  it("carries the device time zone", () => {
    expect(blank("task").timeZone).toBe(
      Intl.DateTimeFormat().resolvedOptions().timeZone,
    );
  });
});
