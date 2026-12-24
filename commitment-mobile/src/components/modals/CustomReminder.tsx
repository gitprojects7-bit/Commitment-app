/**
 * Component: CustomReminder
 * Popup to add a custom reminder time.
 */

import { useState } from "react";
import { Dialog } from "../common/Dialog";
import { Select } from "../forms/Select";

/** Custom reminder popup. */
export function CustomReminder({
  amount,
  unit,
  onSave,
  onClose,
}: {
  amount: number;
  unit: string;
  onSave: (a: number, u: string) => void;
  onClose: () => void;
}) {
  const [a, setA] = useState(String(amount));
  const [u, setU] = useState(unit);
  const [err, setErr] = useState("");
  /** Validates and adds the reminder. */
  const save = () => {
    const n = parseInt(a, 10);
    if (!(n > 0)) return setErr("Enter a number greater than zero");
    onSave(n, u);
  };
  return (
    <Dialog
      title="Custom reminder"
      actions={
        <>
          <button className="tb" onClick={onClose}>
            CANCEL
          </button>
          <button className="btn sm" onClick={save}>
            SAVE
          </button>
        </>
      }
    >
      <p>
        <b>Remind me:</b>
      </p>
      <div className="stack">
        <input
          className="in"
          inputMode="numeric"
          placeholder="45"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <Select
          label="Unit"
          value={u}
          options={["Minutes", "Hours", "Days"]}
          onChange={setU}
        />
      </div>
      {err && <p className="err">{err}</p>}
    </Dialog>
  );
}
