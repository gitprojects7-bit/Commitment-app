/**
 * Types: Common
 * Data shapes for common.
 */

/** Statistic values by key. */
export type Stats = Record<string, string>;

/** Monthly and yearly growth chart points. */
export type Growth = Record<"Monthly" | "Yearly", [string, number][]>;


/** Settings of one metric card. */
export interface MetricDef {
  key: string;
  label: string;
  icon?: string;
  tone: "blue" | "green" | "orange" | "red" | "purple";

  note?: string | ((stats: Stats) => string);

  empty?: string;
}


/** Values needed to draw one metric card. */
export type Tile = [string, string | number, string, string, string?];
