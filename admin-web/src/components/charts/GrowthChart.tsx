/**
 * Component: GrowthChart
 * Line chart of user growth.
 */

import { useState } from "react";

/** Draws the chart from [label, value] points. */
export function GrowthChart({ points }: { points: [string, number][] }) {
  const [hover, setHover] = useState<number | null>(null);

  const width = 600;
  const height = 225;
  const left = 45;
  const right = 580;
  const top = 20;
  const bottom = 190;
  const gridLines = 5;

  const highest = Math.max(100, ...points.map(([, count]) => count));
  const max = Math.ceil(highest / 100) * 100;

  const coords = points.map(([, count], index) => ({
    x: left + (index * (right - left)) / Math.max(1, points.length - 1),
    y: bottom - (count / max) * (bottom - top),
  }));

  const path = coords
    .map((point, index) => {
      if (index === 0) return `M${point.x},${point.y}`;
      const previous = coords[index - 1];
      const middle = (previous.x + point.x) / 2;
      return `C${middle},${previous.y} ${middle},${point.y} ${point.x},${point.y}`;
    })
    .join(" ");

  /** Finds the point nearest the pointer for the tooltip. */
  function handleMove(event: { clientX: number; currentTarget: SVGSVGElement }) {
    if (!coords.length) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * width;
    let nearest = 0;
    coords.forEach((point, index) => {
      if (Math.abs(point.x - x) < Math.abs(coords[nearest].x - x)) {
        nearest = index;
      }
    });
    setHover(nearest);
  }

  const active = hover === null ? null : coords[hover];

  return (
    <div className="chart-box">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="chart"
        role="img"
        aria-label="User growth chart"
        onMouseMove={handleMove}
        onMouseLeave={() => setHover(null)}
      >
        {Array.from({ length: gridLines }, (_, line) => {
          const y = top + (line * (bottom - top)) / (gridLines - 1);
          const value = Math.round(((gridLines - 1 - line) * max) / (gridLines - 1));
          return (
            <g key={line}>
              <line x1={left} x2={right} y1={y} y2={y} />
              <text x="4" y={y + 4}>
                {value}
              </text>
            </g>
          );
        })}
        {points.length > 0 && <path className="line" d={path} />}
        {points.map(([label], index) => (
          <text
            key={`${label}-${index}`}
            x={coords[index].x}
            y="214"
            textAnchor="middle"
          >
            {label}
          </text>
        ))}
        {active && <circle className="pin" cx={active.x} cy={active.y} r="5" />}
      </svg>
      {active && hover !== null && (
        <div
          className={`chart-tip${active.x > 400 ? " flip" : ""}`}
          style={{
            left: `${(active.x / width) * 100}%`,
            top: `${(active.y / height) * 100}%`,
          }}
        >
          <small>{points[hover][0]}</small>
          <b>
            <i />
            Users: {points[hover][1]}
          </b>
        </div>
      )}
    </div>
  );
}
