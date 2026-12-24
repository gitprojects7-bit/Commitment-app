/**
 * Component: Calendar
 * Date picker calendar.
 */

import { useEffect, useRef, useState } from "react";
import { isoToday, pad } from "../../utils/format";
import { Icon } from "../common/Icon";
import { MONTHS, DAYS } from "../../constants/index";

/** Date picker calendar. */
export function Calendar({
  selected,
  min,
  onToggle,
}: {
  selected: string[];
  min?: string;
  onToggle: (d: string) => void;
}) {
  const start = (selected[0] || isoToday()).split("-").map(Number);
  const [view, setView] = useState({ y: start[0], m: start[1] - 1 });
  const [mode, setMode] = useState<"days" | "years" | "months">("days");
  const yearsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mode !== "years") return;
    const box = yearsRef.current;
    const el = box?.querySelector<HTMLElement>(".on");
    if (box && el)
      box.scrollTop = el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
  }, [mode]);
  /** Changes the shown month. */
  const move = (by: number) => {
    const n = new Date(view.y, view.m + by, 1);
    setView({ y: n.getFullYear(), m: n.getMonth() });
  };
  const offset = new Date(view.y, view.m, 1).getDay();
  const count = new Date(view.y, view.m + 1, 0).getDate();
  const today = isoToday();
  if (mode !== "days") {
    const [minY, minM] = min ? min.split("-").map(Number) : [1926, 1];
    const lastY = Math.max(view.y, Number(today.slice(0, 4)) + 50);
    return (
      <div className="cal">
        <div className="cal-head">
          <button
            type="button"
            aria-label="Back to dates"
            onClick={() => setMode("days")}
          >
            <Icon n="chevron_left" />
          </button>
          <b>{mode === "years" ? "Select year" : `Select month, ${view.y}`}</b>
          <span />
        </div>
        {mode === "years" ? (
          <div className="cal-pick" ref={yearsRef}>
            {Array.from({ length: lastY - minY + 1 }, (_, i) => minY + i).map(
              (y) => (
                <button
                  type="button"
                  key={y}
                  className={y === view.y ? "on" : ""}
                  onClick={() => {
                    setView({
                      y,
                      m: y === minY ? Math.max(view.m, minM - 1) : view.m,
                    });
                    setMode("months");
                  }}
                >
                  {y}
                </button>
              ),
            )}
          </div>
        ) : (
          <div className="cal-pick">
            {MONTHS.map((name, m) => (
              <button
                type="button"
                key={name}
                disabled={view.y === minY && m < minM - 1}
                className={m === view.m ? "on" : ""}
                onClick={() => {
                  setView({ y: view.y, m });
                  setMode("days");
                }}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="cal">
      <div className="cal-head">
        <button type="button" aria-label="Previous month" onClick={() => move(-1)}>
          <Icon n="chevron_left" />
        </button>
        <button
          type="button"
          className="cal-title"
          aria-label="Choose year and month"
          onClick={() => setMode("years")}
        >
          {MONTHS[view.m]} {view.y}
          <Icon n="expand_more" />
        </button>
        <button type="button" aria-label="Next month" onClick={() => move(1)}>
          <Icon n="chevron_right" />
        </button>
      </div>
      <div className="cal-grid">
        {DAYS.map((x) => (
          <small key={x}>{x.slice(0, 2)}</small>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <i key={`e${i}`} />
        ))}
        {Array.from({ length: count }, (_, i) => {
          const iso = `${view.y}-${pad(view.m + 1)}-${pad(i + 1)}`;
          return (
            <button
              type="button"
              key={iso}
              disabled={min !== undefined && iso < min}
              aria-pressed={selected.includes(iso)}
              className={`${selected.includes(iso) ? "on" : ""} ${iso === today ? "today" : ""}`}
              onClick={() => onToggle(iso)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
