/**
 * Service: Security API
 * Placeholder until connected to the backend.
 */

import type { Stats } from "../../types/common.types";
import type { SecurityEvent } from "../../types/security.types";

/** Security requests. */
export const securityApi = {
  /** GET /security/stats. Keys: failedLogins, activeSessions, sessionAdmins, adminUsers, enabledAdmins, suspicious. */
  async getStats(): Promise<Stats> {
    return {};
  },
  /** GET /security/events. */
  async listEvents(): Promise<SecurityEvent[]> {
    return [];
  },
};
