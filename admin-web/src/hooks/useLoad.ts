/**
 * Hook: useLoad
 * Shared data loading for pages.
 */

import { useEffect, useState } from "react";

/** Loads data once on mount and returns it with a reload function. */
export function useLoad<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState(false);

  /** Fetches the data again, for example after a save. */
  async function reload() {
    setError(false);
    try {
      setData(await load());
    } catch {
      setError(true);
    }
  }

  useEffect(() => {
    void reload();
  }, []);

  return { data, error, reload };
}
