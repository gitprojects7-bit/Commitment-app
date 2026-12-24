/**
 * Service: Configuration API
 * Placeholder until connected to the backend.
 */

import type { Config } from "../../types/settings.types";

let configStore: Config = {
  trialLimit: "",
  activeLimit: "",
  maxFile: "10 MB",
  trial: "14 days",
  grace: "7 days",
  lead: "30 minutes",
  quiet: "10:00 PM – 8:00 AM",
  edits: true,
  tracking: true,
  auto: true,
  push: true,
  mail: true,
  failure: true,
  billing: true,
  attachment: false,
  types: ["PDF", "DOCX", "PNG", "JPG"],
};
/** Configuration requests. */
export const configApi = {
  /** GET /config. */
  async get(): Promise<Config> {
    return { ...configStore };
  },
  /** PUT /config. */
  async save(next: Config): Promise<void> {
    configStore = next;
  },
};
