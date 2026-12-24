/**
 * Service: Support API
 * Placeholder until connected to the backend.
 */

import type { Stats } from "../../types/common.types";
import type { Ticket } from "../../types/support.types";

/** Support requests. */
export const supportApi = {
  /** GET /support/stats. Keys: open, newToday, waiting, resolved, and optional <key>Change notes. */
  async getStats(): Promise<Stats> {
    return {};
  },
  /** GET /support/tickets. */
  async listTickets(): Promise<Ticket[]> {
    return [];
  },
};
