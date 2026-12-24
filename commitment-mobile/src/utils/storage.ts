/**
 * Utility: Storage
 * Safe access to saved browser data.
 */



/** Reads and writes saved values. */
export const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
    }
  },
};
