/**
 * Tests: Navigation
 * Checks that every page has a unique URL and the lookup works both ways.
 */

import { describe, expect, it } from "vitest";
import { NAV, PAGE_FOR_PATH, PATHS, TITLES } from "./navigation";

describe("navigation", () => {
  it("gives every sidebar page a title and a unique path", () => {
    const paths = NAV.map(([page]) => PATHS[page]);
    expect(new Set(paths).size).toBe(NAV.length);
    NAV.forEach(([page]) => expect(TITLES[page]).toBeDefined());
  });
  it("finds the page from its path", () => {
    expect(PAGE_FOR_PATH["/users"]).toBe("Users");
    expect(PAGE_FOR_PATH["/unknown"]).toBeUndefined();
  });
});
