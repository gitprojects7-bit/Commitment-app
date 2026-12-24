/**
 * Types: Support
 * Data shapes for support.
 */

/** One support ticket. */
export interface Ticket {
  id: string;
  user: string;
  issue: string;
  priority: string;
  assigned: string;
  status: string;
}
