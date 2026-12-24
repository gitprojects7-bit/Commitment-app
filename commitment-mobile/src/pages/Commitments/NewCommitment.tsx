/**
 * Page: NewCommitment
 * Create, edit or reschedule a commitment.
 */

import { useState } from "react";
import type { Commitment } from "../../types/app.types";
import { useApp } from "../../context/AppContext";
import { blank } from "../../utils/commitment";
import { PRESETS, TYPES } from "../../constants/index";
import { LocationPicker } from "../Location/LocationPicker";
import { dmy, isoToday } from "../../utils/format";
import { backend } from "../../services/api/backend";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Icon } from "../../components/common/Icon";
import { Field } from "../../components/forms/Field";
import { Pick } from "../../components/forms/Pick";
import { PlaceField } from "../../components/forms/PlaceField";
import { Select } from "../../components/forms/Select";
import { CustomReminder } from "../../components/modals/CustomReminder";
import { RepeatDates } from "../../components/modals/RepeatDates";

/** Commitment form. */
export function NewCommitment({
  editing,
  reschedule = false,
}: {
  editing?: Commitment;
  reschedule?: boolean;
}) {
  const { nav, run, toast, session, setItems } = useApp();
  const init = editing ?? blank("task");
  const preset = PRESETS.includes(init.reminder);
  const [d, setD] = useState<Commitment>({
    ...init,
    reminder: !init.reminder ? "" : preset ? init.reminder : "Custom",
  });
  const [repeatOpt, setRepeatOpt] = useState(
    init.repeat.startsWith("Custom:") ? "Custom..." : init.repeat,
  );
  const parts = init.reminder.split(" ");
  const [custom, setCustom] = useState({
    amount: preset ? 45 : parseInt(parts[0], 10) || 45,
    unit:
      ["Minutes", "Hours", "Days"].includes(parts[1]) && !preset
        ? parts[1]
        : "Minutes",
  });
  const [dlg, setDlg] = useState<"" | "reminder" | "dates">("");
  /** Updates fields of the draft. */
  const set = (p: Partial<Commitment>) => setD((x) => ({ ...x, ...p }));
  /** Lets the user choose a place for a field. */
  const pickPlace = async (key: "myLocation" | "location") => {
    const l = (await nav.push(<LocationPicker />)) as string | undefined;
    if (l) set({ [key]: l });
  };
  const inPerson = d.type === "inPerson";
  /** Validates and saves the commitment. */
  async function save() {
    const bad = !d.title.trim()
      ? "Please enter a commitment title"
      : d.type === "online" && !d.meetingLink?.trim()
        ? "Please enter the meeting link"
        : inPerson && !d.location?.trim()
          ? "Please enter the location"
          : inPerson && !d.meetingPerson?.trim()
            ? "Please enter the meeting person"
            : !d.reminder
              ? "Please select a reminder"
              : "";
    if (bad) return toast(bad);
    const draft: Commitment = {
      ...d,
      title: d.title.trim(),
      remarks: d.remarks.trim(),
      reminder:
        d.reminder === "Custom"
          ? `${custom.amount} ${custom.unit}`
          : d.reminder,
      repeat:
        repeatOpt === "Custom..."
          ? `Custom: ${d.customRepeatDates.map(dmy).join(", ")}`
          : repeatOpt,
      meetingLink: d.type === "online" ? d.meetingLink?.trim() : undefined,
      meetingPerson: inPerson ? d.meetingPerson?.trim() : undefined,
      myLocation: inPerson ? d.myLocation?.trim() : undefined,
      location: inPerson ? d.location?.trim() : undefined,
      rescheduleReason: reschedule
        ? d.rescheduleReason.trim()
        : d.rescheduleReason,
    };
    const ok = await run(async () => {
      if (editing) {
        await session(() => backend.updateCommitment(draft), undefined);
        setItems((l) => l.map((c) => (c.id === draft.id ? draft : c)));
      } else {
        const made = await session(() => backend.createCommitment(draft), {
          ...draft,
          id: crypto.randomUUID(),
        });
        setItems((l) => [...l, made]);
      }
    });
    if (ok) nav.pop(true);
  }
  return (
    <Screen
      title={
        reschedule
          ? "Reschedule Commitment"
          : editing
            ? "Edit Commitment"
            : "New Commitment"
      }
    >
      <h2 className="sect">Set commitment</h2>
      <p className="muted">Choose a type and add only the details you need.</p>
      <Clay r={22} b="#DDF3FF" className="types">
        {TYPES.map(([t, label, icon]) => (
          <button
            key={t}
            className={d.type === t ? "on" : ""}
            onClick={() => set({ type: t })}
          >
            <Icon n={icon} />
            <span>{label}</span>
          </button>
        ))}
      </Clay>
      <Clay r={26} className="form">
        <Field label="Title">
          <input
            className="in"
            placeholder="What do you need to do?"
            value={d.title}
            onChange={(e) => set({ title: e.target.value })}
          />
        </Field>
        {reschedule && (
          <Field label="Reschedule Reason">
            <textarea
              className="in"
              rows={3}
              placeholder="Why are you rescheduling?"
              value={d.rescheduleReason}
              onChange={(e) => set({ rescheduleReason: e.target.value })}
            />
          </Field>
        )}
        <div className="two">
          <Pick
            label="Date"
            value={d.date}
            placeholder="Select date"
            icon="calendar_today"
            type="date"
            min={isoToday()}
            onChange={(date) => set({ date })}
          />
          <Pick
            label="Time"
            value={d.time}
            placeholder="Select time"
            icon="schedule"
            type="time"
            onChange={(time) => set({ time })}
          />
        </div>
        {d.type === "online" && (
          <Field label="Meeting Link">
            <div className="in">
              <Icon n="link" />
              <input
                type="url"
                placeholder="https://meet.google.com/"
                value={d.meetingLink ?? ""}
                onChange={(e) => set({ meetingLink: e.target.value })}
              />
            </div>
          </Field>
        )}
        {inPerson && (
          <>
            <Field label="Meeting Person">
              <input
                className="in"
                placeholder="Who are you meeting?"
                value={d.meetingPerson ?? ""}
                onChange={(e) => set({ meetingPerson: e.target.value })}
              />
            </Field>
            <PlaceField
              label="My Location"
              value={d.myLocation ?? ""}
              onPick={() => void pickPlace("myLocation")}
            />
            <PlaceField
              label="Meeting Location"
              value={d.location ?? ""}
              onPick={() => void pickPlace("location")}
            />
          </>
        )}
        <Field label="Reminder">
          <div className="stack">
            <Select
              label="Remind by"
              multiple
              value={d.reminderMethod}
              options={["Email", "Popup", "Notification"]}
              onChange={(v) => set({ reminderMethod: v })}
            />
            <Select
              label="Timing"
              value={d.reminderTiming}
              options={["Before", "After"]}
              onChange={(v) => set({ reminderTiming: v })}
            />
            <Select
              label="Reminder duration"
              placeholder="Reminder duration"
              value={d.reminder}
              options={[
                ...PRESETS.map((p) => ({
                  value: p,
                  label: `${p} ${d.reminderTiming}`,
                })),
                {
                  value: "Custom",
                  label:
                    d.reminder === "Custom"
                      ? `Custom (${custom.amount} ${custom.unit})`
                      : "Custom",
                },
              ]}
              onChange={(v) =>
                v === "Custom" ? setDlg("reminder") : set({ reminder: v })
              }
            />
          </div>
        </Field>
        <Field label="Repeat">
          <Select
            label="Repeat"
            value={repeatOpt}
            options={[
              "Does not repeat",
              "Daily",
              "Weekly",
              "Weekdays",
              "Monthly",
              "Yearly",
              "Custom...",
            ]}
            onChange={(v) => {
              if (v === "Custom...") setDlg("dates");
              else {
                setRepeatOpt(v);
                set({ customRepeatDates: [] });
              }
            }}
          />
          {repeatOpt === "Custom..." && d.customRepeatDates.length > 0 && (
            <Clay r={14} b="#DDF3FF" className="chosen">
              <Icon n="event" />
              <span>{d.customRepeatDates.map(dmy).join(", ")}</span>
              <button className="tb" onClick={() => setDlg("dates")}>
                EDIT
              </button>
            </Clay>
          )}
        </Field>
        <Field label="Remarks">
          <textarea
            className="in"
            rows={3}
            placeholder="Add any additional notes"
            value={d.remarks}
            onChange={(e) => set({ remarks: e.target.value })}
          />
        </Field>
        <button className="btn block" onClick={save}>
          {reschedule
            ? "RESCHEDULE"
            : editing
              ? "SAVE CHANGES"
              : "SAVE COMMITMENT"}
        </button>
      </Clay>
      {dlg === "reminder" && (
        <CustomReminder
          amount={custom.amount}
          unit={custom.unit}
          onClose={() => setDlg("")}
          onSave={(amount, unit) => {
            setCustom({ amount, unit });
            set({ reminder: "Custom" });
            setDlg("");
          }}
        />
      )}
      {dlg === "dates" && (
        <RepeatDates
          initial={d.customRepeatDates}
          onClose={() => setDlg("")}
          onSave={(dates) => {
            set({ customRepeatDates: dates });
            setRepeatOpt("Custom...");
            setDlg("");
          }}
        />
      )}
    </Screen>
  );
}
