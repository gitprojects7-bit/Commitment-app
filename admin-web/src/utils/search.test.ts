/**
 * Tests: Search
 * Checks text matching and list helpers.
 */

import { describe, expect, it } from "vitest";
import { matches, toItems, unique } from "./search";

describe("matches", () => {
  it("ignores case and spaces around the query", () => {
    expect(matches("  JOHN ", "John Doe", "a@b.com")).toBe(true);
  });
  it("searches across all fields", () => {
    expect(matches("b.com", "John", "a@b.com")).toBe(true);
  });
  it("returns false when nothing matches", () => {
    expect(matches("xyz", "John", "a@b.com")).toBe(false);
  });
  it("matches everything for an empty query", () => {
    expect(matches("", "John")).toBe(true);
  });
});

describe("list helpers", () => {
  it("removes duplicates and keeps order", () => {
    expect(unique(["a", "b", "a"])).toEqual(["a", "b"]);
  });
  it("turns strings into value and label pairs", () => {
    expect(toItems(["x"])).toEqual([["x", "x"]]);
  });
});
