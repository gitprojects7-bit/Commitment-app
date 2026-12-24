/**
 * Service: Dashboard API
 * Placeholder until connected to the backend.
 */

import type { Growth, Stats } from "../../types/common.types";

/** Dashboard requests. */
export const dashboardApi = {
  /**
   * GET /dashboard/stats. String values; percentages without "%".
   * Keys: totalUsers, activeUsers, trialUsers, paidUsers, todayCreated, todayCompleted,
   * todayLate, todayMissed, todayCancelled, todayRescheduled, popupDelivered,
   * notificationDelivered, failedDelivery, monthNew, monthCancel, monthRevenue,
   * monthNetGrowth, yearNew, yearCancel, yearRevenue, yearNetGrowth.
   */
  async getStats(): Promise<Stats> {
    return {};
  },
  /** GET /dashboard/growth. Send 0 for empty periods. */
  async getGrowth(): Promise<Growth> {
    return { Monthly: [], Yearly: [] };
  },
};
