/**
 * Service: Notifications API
 * Placeholder until connected to the backend.
 */

import type { Stats } from "../../types/common.types";
import type { Delivery } from "../../types/notification.types";

/** Notifications requests. */
export const notificationApi = {
  /** GET /notifications/stats. Keys (percent, no "%"): sent, delivered, failed, pending. */
  async getStats(): Promise<Stats> {
    return {};
  },
  /** GET /notifications/deliveries. */
  async listDeliveries(): Promise<Delivery[]> {
    return [];
  },
  /** POST /notifications/send. Channel: In-app, SMS or Email. */
  async send(
    _emails: string[],
    _title: string,
    _message: string,
    _channel: string,
  ): Promise<void> {},
};
