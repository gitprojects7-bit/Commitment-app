/**
 * Types: Settings
 * Data shapes for settings.
 */

/** The admin's personal on/off preferences. */
export type Settings = Record<
  "Email alerts" | "Popup alerts" | "Two-factor authentication",
  boolean
>;


/** Product-wide configuration values. */
export type Config = Record<string, string | boolean | string[]>;
