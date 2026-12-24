/**
 * Utility: Format
 * Text formatting helpers.
 */

/** Converts a Date into the display format used in the app. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
