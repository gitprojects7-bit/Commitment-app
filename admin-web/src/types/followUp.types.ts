/**
 * Types: Follow-up
 * Data shapes for follow-up.
 */

/** One follow-up commitment. */
export interface FollowUp {
  title: string;
  user: string;
  commitment: string;
  due: string;
  status: string;
}
