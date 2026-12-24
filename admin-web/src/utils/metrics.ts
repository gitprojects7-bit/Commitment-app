/**
 * Utility: Metrics
 * Prepares metric cards.
 */

import type { MetricDef, Stats, Tile } from "../types/common.types";


/** Combines metric definitions with stats values to build the cards. */
export function metricTiles(defs: MetricDef[], stats?: Stats | null): Tile[] {
  const values = stats ?? {};
  return defs.map((def): Tile => {
    const note = typeof def.note === "function" ? def.note(values) : def.note;
    const value = values[def.key] ?? def.empty ?? "0";
    return [def.label, value, def.icon ?? "", def.tone, note];
  });
}
