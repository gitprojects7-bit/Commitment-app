/**
 * File: Constants
 * Fixed values used across the app.
 */

import type { CType } from "../types/app.types";

/** Short month names. */
export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
/** Weekday names. */
export const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
/** Commitment types with their labels and icons. */
export const TYPES: [CType, string, string, string][] = [
  ["task", "Task", "check_circle_outline", "task_alt"],
  ["online", "Online", "video_call", "videocam"],
  ["inPerson", "In-person", "groups", "location_on"],
];
/** Display name of each type. */
export const LABEL: Record<CType, string> = {
  task: "Task",
  online: "Online",
  inPerson: "In person",
};
/** Icon of each type. */
export const ICON: Record<CType, string> = {
  task: "task_alt",
  online: "videocam",
  inPerson: "location_on",
};
/** Quick reminder choices. */
export const PRESETS = [
  "5 minutes",
  "10 minutes",
  "15 minutes",
  "30 minutes",
  "1 hour",
  "1 day",
];
/** Email validation pattern. */
export const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
/** Bottom navigation tabs. */
export const TABS: [string, string][] = [
  ["home", "Home"],
  ["task_alt", "Task"],
  ["videocam", "Online"],
  ["groups", "In-person"],
  ["person", "Profile"],
];
