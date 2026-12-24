/**
 * Service: Subscription API
 * Placeholder until connected to the backend.
 */

import type { Stats } from "../../types/common.types";

/** Subscription requests. */
export const subscriptionApi = {
  /** GET /subscriptions/stats. Keys: paymentCancelled, paymentFailed. */
  async getStats(): Promise<Stats> {
    return {};
  },
};
