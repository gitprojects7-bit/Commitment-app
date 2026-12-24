/**
 * Service: Location API
 * Placeholder until connected to the backend.
 */

import type { Stats } from "../../types/common.types";

/** Location requests. */
export const locationApi = {
  /** GET /location/stats. Keys: totalDistance, averageDistance, averageTravel, leaveByAlerts (with units). */
  async getStats(): Promise<Stats> {
    return {};
  },
};
