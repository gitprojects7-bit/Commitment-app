/**
 * Types: Security
 * Data shapes for security.
 */

/** One access or security event. */
export interface SecurityEvent {
  time: string;
  source: string;
  device: string;
  ip: string;
  status: string;
}
