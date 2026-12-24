/**
 * Component: MiniMetrics
 * Small coloured value boxes.
 */

import type { MetricDef, Stats } from "../../types/common.types";
import { Icon } from "./Icon";

/** Small coloured value boxes. */
export function MiniMetrics({
  defs,
  stats,
  prefix = "",
}: {
  defs: MetricDef[];
  stats: Stats;
  prefix?: string;
}) {
  return (
    <div className="minis">
      {defs.map((def) => (
        <div className={`mini ${def.tone}`} key={def.key}>
          <i>
            <Icon name={def.icon ?? ""} />
          </i>
          <div>
            <small>{def.label}</small>
            <b>{stats[`${prefix}${def.key}`] ?? "0"}</b>
          </div>
        </div>
      ))}
    </div>
  );
}
