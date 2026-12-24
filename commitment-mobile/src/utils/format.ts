/**
 * Utility: Format
 * Date and time formatting.
 */

import { MONTHS } from "../constants/index";

/** Adds a leading zero. */
export const pad = (n: number) => String(n).padStart(2, "0");
/** Formats a time for display. */
export const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};
/** Formats a date as day-month-year. */
export const dmy = (d: string) => {
  const [y, m, day] = d.split("-").map(Number);
  return `${day}/${m}/${y}`;
};
/** Formats a date in long form. */
export const longDate = (d: string) => {
  const [y, m, day] = d.split("-").map(Number);
  return `${day} ${MONTHS[m - 1]} ${y}`;
};
/** Today as YYYY-MM-DD. */
export const isoToday = () => {
  const n = new Date();
  return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
};
/** Current time as HH:MM. */
export const nowHM = () => {
  const n = new Date();
  return `${pad(n.getHours())}:${pad(n.getMinutes())}`;
};
