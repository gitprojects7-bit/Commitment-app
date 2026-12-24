/**
 * Service: Reports API
 * Placeholder until connected to the backend.
 */

import type { ReportFile } from "../../types/report.types";

/** Reports requests. */
export const reportApi = {
  /** POST /reports/generate. Returns the file, or null when there is no data. */
  async generate(_report: string): Promise<ReportFile | null> {
    return null;
  },
};
