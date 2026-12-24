/**
 * Types: Audit log
 * Data shapes for audit log.
 */

/** One audit log entry. */
export interface Audit {
  time: string;
  admin: string;
  action: string;
  module: string;
  record: string;
  result: string;
  details: string;
  ageDays: number;
}
