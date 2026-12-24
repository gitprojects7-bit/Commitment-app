/**
 * Page: Dashboard
 * Headline metrics, growth chart, today's commitments, alert health and business snapshot.
 */

import { useState } from "react";
import { Bar } from "../../components/common/Bar";
import { MiniMetrics } from "../../components/common/MiniMetrics";
import { Select } from "../../components/common/Select";
import { Tiles } from "../../components/common/Tiles";
import { GrowthChart } from "../../components/charts/GrowthChart";
import { METRICS } from "../../constants/metrics";
import { OPTIONS, PERIOD_LABELS } from "../../constants/options";
import { LoadError } from "../../components/common/LoadError";
import { useLoad } from "../../hooks/useLoad";
import { dashboardApi } from "../../services/api/dashboardApi";
import type { Growth } from "../../types/common.types";
import { metricTiles } from "../../utils/metrics";

/** Loads and displays the dashboard. */
export function Dashboard() {
  const stats = useLoad(dashboardApi.getStats);
  const growth = useLoad(dashboardApi.getGrowth);
  const [mode, setMode] = useState<keyof Growth>("Monthly");
  const [period, setPeriod] = useState("month");

  if (stats.error || growth.error)
    return (
      <LoadError
        onRetry={() => {
          void stats.reload();
          void growth.reload();
        }}
      />
    );
  if (!stats.data || !growth.data) return <span className="spinner" />;

  const values = stats.data;

  return (
    <>
      <Tiles items={metricTiles(METRICS.dashboardTop, values)} />
      <div className="grid">
        <div className="card tall">
          <header>
            <h3>User Growth</h3>
            <Select
              value={mode}
              options={OPTIONS.growthMode}
              onChange={(value) => setMode(value as keyof Growth)}
            />
          </header>
          <GrowthChart points={growth.data[mode]} />
        </div>
        <div className="card tall">
          <header>
            <h3>Commitments Today</h3>
          </header>
          <MiniMetrics defs={METRICS.dashboardToday} stats={values} />
        </div>
        <div className="card">
          <header>
            <h3>Alert Health</h3>
          </header>
          {METRICS.dashboardAlerts.map((def) => (
            <div className={`health ${def.tone}`} key={def.key}>
              <span>
                {def.label}
                <b>{values[def.key] ?? "0"}%</b>
              </span>
              <Bar value={values[def.key] ?? "0"} />
            </div>
          ))}
        </div>
        <div className="card">
          <header>
            <h3>Business Snapshot</h3>
            <Select
              value={period}
              options={OPTIONS.period}
              labels={PERIOD_LABELS}
              onChange={setPeriod}
            />
          </header>
          <MiniMetrics
            defs={METRICS.dashboardSnapshot}
            stats={values}
            prefix={period}
          />
        </div>
      </div>
    </>
  );
}
