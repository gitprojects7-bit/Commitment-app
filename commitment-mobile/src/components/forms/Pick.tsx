/**
 * Component: Pick
 * Date or time picker field.
 */

import { useState } from "react";
import { dmy, fmtTime, nowHM, pad } from "../../utils/format";
import { Field } from "./Field";
import { Icon } from "../common/Icon";
import { Dialog } from "../common/Dialog";
import { Calendar } from "./Calendar";
import { TimeColumn } from "./TimeColumn";

/** Date or time picker field. */
export function Pick({
  label,
  value,
  placeholder,
  icon,
  type,
  min,
  onChange,
}: {
  label: string;
  value?: string;
  placeholder: string;
  icon: string;
  type: "date" | "time";
  min?: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [h, setH] = useState("9");
  const [m, setM] = useState("00");
  const [ap, setAp] = useState("AM");
  const shown = value
    ? type === "date"
      ? dmy(value)
      : fmtTime(value)
    : placeholder;
  /** Opens the picker. */
  const show = () => {
    if (type === "date") setDate(value ?? "");
    else {
      const [hh, mm] = (value || nowHM()).split(":").map(Number);
      setH(String(hh % 12 || 12));
      setM(pad(mm));
      setAp(hh < 12 ? "AM" : "PM");
    }
    setOpen(true);
  };
  /** Confirms the selection. */
  const done = () => {
    if (type === "date") {
      if (date) onChange(date);
    } else onChange(`${pad((Number(h) % 12) + (ap === "PM" ? 12 : 0))}:${m}`);
    setOpen(false);
  };
  return (
    <Field label={label}>
      <button type="button" className="in pick" aria-label={label} onClick={show}>
        <Icon n={icon} />
        <span className={value ? "" : "ph"}>{shown}</span>
      </button>
      {open && (
        <Dialog
          title={type === "date" ? "Select date" : "Select time"}
          actions={
            <>
              <button type="button" className="btn out sm" onClick={() => setOpen(false)}>
                CANCEL
              </button>
              <button
                type="button"
                className="btn sm"
                disabled={type === "date" && !date}
                onClick={done}
              >
                DONE
              </button>
            </>
          }
        >
          {type === "date" ? (
            <Calendar
              selected={date ? [date] : []}
              min={min}
              onToggle={setDate}
            />
          ) : (
            <div className="time">
              <TimeColumn
                label="Hour"
                options={Array.from({ length: 12 }, (_, i) => String(i + 1))}
                value={h}
                onChange={setH}
              />
              <TimeColumn
                label="Minute"
                options={Array.from({ length: 60 }, (_, i) => pad(i))}
                value={m}
                onChange={setM}
              />
              <TimeColumn
                label="AM / PM"
                options={["AM", "PM"]}
                value={ap}
                onChange={setAp}
              />
            </div>
          )}
        </Dialog>
      )}
    </Field>
  );
}
