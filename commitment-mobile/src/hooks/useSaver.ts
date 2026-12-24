/**
 * Hook: useSaver
 * Saves changes to a commitment.
 */

import { useApp } from "../context/AppContext";
import type { Commitment } from "../types/app.types";
import { backend } from "../services/api/backend";

/** Returns a save function for one commitment. */
export function useSaver(id?: string) {
  const { items, setItems, run, session, toast } = useApp();
  const c = items.find((x) => x.id === id);
  /** Applies the changes and stores them. */
  const save = async (patch: Partial<Commitment>, ok: () => void) => {
    if (!c) return;
    const draft = { ...c, ...patch };
    if (
      await run(async () => {
        await session(() => backend.updateCommitment(draft), undefined);
        setItems((l) => l.map((x) => (x.id === draft.id ? draft : x)));
      })
    )
      ok();
  };
  return { c, save, toast };
}
