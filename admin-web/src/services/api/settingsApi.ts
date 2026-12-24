/**
 * Service: Settings API
 * Placeholder until connected to the backend.
 */

import type { Settings } from "../../types/settings.types";

let settingsStore: Settings = {
  "Email alerts": false,
  "Popup alerts": false,
  "Two-factor authentication": false,
};
/** Settings requests. */
export const settingsApi = {
  /** GET /me/settings. */
  async get(): Promise<Settings> {
    return { ...settingsStore };
  },
  /** PUT /me/settings. */
  async save(next: Settings): Promise<void> {
    settingsStore = next;
  },
};
