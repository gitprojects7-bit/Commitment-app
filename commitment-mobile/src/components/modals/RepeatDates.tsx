/**
 * Component: RepeatDates
 * Popup to choose repeat dates.
 */

import { useState } from "react";
import { Dialog } from "../common/Dialog";
import { Calendar } from "../forms/Calendar";
import { isoToday, dmy } from "../../utils/format";

/** Repeat date popup. */
export function RepeatDates({
  initial,
  onSave,
  onClose,
}: {
  initial: string[];
  onSave: (d: string[]) => void;
  onClose: () => void;
}) {
  const [dates, setDates] = useState(initial);
  /** Selects or removes a date. */
  const toggle = (d: string) =>
    setDates((l) =>
      l.includes(d) ? l.filter((x) => x !== d) : [...l, d].sort(),
    );
  return (
    <Dialog
      title="Select repeat dates"
      actions={
        <>
          <button className="tb" onClick={onClose}>
            CANCEL
          </button>
          <button
            className="btn sm"
            disabled={!dates.length}
            onClick={() => onSave(dates)}
          >
            DONE
          </button>
        </>
      }
    >
      <Calendar selected={dates} min={isoToday()} onToggle={toggle} />
      {dates.length > 0 && (
        <p className="muted">Selected: {dates.map(dmy).join(", ")}</p>
      )}
    </Dialog>
  );
}
