/**
 * Page: Reached
 * Screen for marking arrival at a meeting.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useSaver } from "../../hooks/useSaver";
import { nowHM } from "../../utils/format";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Pick } from "../../components/forms/Pick";
import { Field } from "../../components/forms/Field";

/** Arrival screen. */
export function Reached({ id }: { id?: string }) {
  const { nav } = useApp();
  const { c, save } = useSaver(id);
  const [time, setTime] = useState(c?.reachedAt ?? nowHM());
  const [avail, setAvail] = useState(c?.personAvailable ?? true);
  const [notes, setNotes] = useState(c?.importantNotes ?? "");
  return (
    <Screen title="Reached">
      <Clay r={26} className="form">
        <p>
          <b>What time did you reach?</b>
        </p>
        <Pick
          label="Reached time"
          value={time}
          placeholder="Select time"
          icon="schedule"
          type="time"
          onChange={setTime}
        />
        <label className="check">
          <input
            type="checkbox"
            checked={avail}
            onChange={(e) => setAvail(e.target.checked)}
          />
          Person available
        </label>
        <Field label="Important notes">
          <textarea
            className="in"
            rows={4}
            placeholder="Add important notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Field>
        <button
          className="btn block"
          onClick={() =>
            void save(
              {
                reachedAt: time,
                personAvailable: avail,
                importantNotes: notes.trim(),
              },
              () => nav.pop(true),
            )
          }
        >
          SAVE REACHED DETAILS
        </button>
      </Clay>
    </Screen>
  );
}
