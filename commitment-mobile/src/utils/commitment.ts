/**
 * Utility: Commitment
 * Commitment helpers.
 */

import type { CType, Commitment } from "../types/app.types";

/** Creates an empty commitment of a type. */
export const blank = (type: CType): Commitment => ({
  type,
  title: "",
  remarks: "",
  reminder: "",
  reminderMethod: "Email",
  reminderTiming: "Before",
  repeat: "Does not repeat",
  customRepeatDates: [],
  rescheduleReason: "",
  importantNotes: "",
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
});
