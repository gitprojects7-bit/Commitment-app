/**
 * File: Delay
 * Simulates network waiting time.
 */

/** Waits for the given milliseconds. Remove once the real API is connected. */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
