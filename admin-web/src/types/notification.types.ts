/**
 * Types: Notification
 * Data shapes for notification.
 */

/** One notification delivery record. */
export interface Delivery {
  time: string;
  user: string;
  alert: string;
  channel: string;
  status: string;
}
