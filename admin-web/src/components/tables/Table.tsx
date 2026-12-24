/**
 * Component: Table
 * Shared data table.
 */

import type { ReactNode } from "react";

/** Shared data table. */
export const Table = ({
  head,
  rows,
  empty,
  onRow,
  fit,
  grow,
}: {
  head: string[];
  rows: ReactNode[][];
  empty: string;
  onRow?: (i: number) => void;
  fit?: boolean;
  grow?: boolean;
}) => (
  <div className={`card table-wrap${fit ? " fit" : ""}${grow ? " grow" : ""}`}>
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr
            key={i}
            className={onRow ? "clickable" : ""}
            onClick={() => onRow?.(i)}
          >
            {r.map((c, j) => (
              <td key={j}>{c}</td>
            ))}
          </tr>
        ))}
        {!rows.length && (
          <tr className="empty">
            <td colSpan={head.length}>{empty}</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);
