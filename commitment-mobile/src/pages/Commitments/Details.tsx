/**
 * Page: Details
 * Full details of one commitment.
 */

import { useState, type ReactNode } from "react";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Icon } from "../../components/common/Icon";
import { ICON, LABEL } from "../../constants/index";
import { longDate, fmtTime, dmy } from "../../utils/format";
import { Detail } from "../../components/common/Detail";
import { MeetingRoute } from "./MeetingRoute";
import { Reached } from "./Reached";
import { NewCommitment } from "./NewCommitment";
import { Confirm } from "../../components/common/Confirm";

/** Commitment details screen. */
export function Details({ id }: { id?: string }) {
  const { nav, items, setItems, run, session } = useApp();
  const [confirm, setConfirm] = useState(false);
  const c = items.find((x) => x.id === id);
  if (!c) return null;
  /** Opens another screen. */
  const go = (node: ReactNode) => void nav.push(node);
  /** Deletes the commitment. */
  async function remove() {
    setConfirm(false);
    if (
      await run(async () => {
        await session(() => backend.deleteCommitment(c?.id), undefined);
        setItems((l) => l.filter((x) => x.id !== c?.id));
      })
    )
      nav.pop(true);
  }
  return (
    <Screen title="Commitment Details">
      <Clay r={26} className="form">
        <div className="head">
          <Clay r={18} a="#BFEAFF" b="#8EDBFF" className="big">
            <Icon n={ICON[c.type]} />
          </Clay>
          <div>
            <span className="tag">{LABEL[c.type]}</span>
            <h1>{c.title}</h1>
          </div>
        </div>
        {c.remarks && <p className="muted">{c.remarks}</p>}
        <Clay r={20} a="#E8F8FF" b="#BFE6F8" className="sched">
          <Icon n="event_available" />
          <div>
            <b>{c.date ? longDate(c.date) : "Date not scheduled"}</b>
            <span>{c.time ? fmtTime(c.time) : "Time not scheduled"}</span>
          </div>
        </Clay>
        <h4 className="sl">Commitment information</h4>
        {c.date && (
          <Detail icon="calendar_today" label="Date" value={dmy(c.date)} />
        )}
        {c.time && (
          <Detail icon="schedule" label="Time" value={fmtTime(c.time)} />
        )}
        <Detail
          icon="notifications_active"
          label="Reminder"
          value={`${c.reminderMethod} · ${c.reminderTiming} · ${c.reminder}`}
        />
        <Detail icon="repeat" label="Repeat" value={c.repeat} />
        {c.meetingPerson && (
          <Detail
            icon="person_outline"
            label="Meeting person"
            value={c.meetingPerson}
          />
        )}
        {c.myLocation && (
          <Detail icon="my_location" label="My location" value={c.myLocation} />
        )}
        {c.location && (
          <Detail
            icon="location_on"
            label="Meeting location"
            value={c.location}
          />
        )}
        {c.meetingLink && (
          <Detail icon="link" label="Meeting link" value={c.meetingLink} />
        )}
        {c.reachedAt && (
          <Detail icon="flag" label="Reached" value={fmtTime(c.reachedAt)} />
        )}
        {c.personAvailable !== undefined && (
          <Detail
            icon="person_pin"
            label="Person available"
            value={c.personAvailable ? "Yes" : "No"}
          />
        )}
        {c.importantNotes && (
          <Detail
            icon="sticky_note_2"
            label="Important notes"
            value={c.importantNotes}
          />
        )}
        {c.type === "inPerson" && (
          <>
            <h4 className="sl">Meeting actions</h4>
            <div className="two">
              <button
                className="btn"
                onClick={() => go(<MeetingRoute id={c.id} title="Start Now" />)}
              >
                <Icon n="play_arrow" />
                START NOW
              </button>
              <button
                className="btn out"
                onClick={() =>
                  go(<MeetingRoute id={c.id} title="I'm on the Way" />)
                }
              >
                <Icon n="directions_car" />
                I'M ON THE WAY
              </button>
            </div>
            <button
              className="btn out block"
              onClick={() => go(<Reached id={c.id} />)}
            >
              <Icon n="flag" />
              REACHED
            </button>
          </>
        )}
        <h4 className="sl">Manage commitment</h4>
        <div className="two">
          <button
            className="btn"
            onClick={() => go(<NewCommitment editing={c} reschedule />)}
          >
            RESCHEDULE
          </button>
          <button
            className="btn out"
            onClick={() => go(<NewCommitment editing={c} />)}
          >
            EDIT
          </button>
        </div>
        <button className="btn out block red" onClick={() => setConfirm(true)}>
          <Icon n="delete_outline" />
          DELETE COMMITMENT
        </button>
      </Clay>
      {confirm && (
        <Confirm
          danger
          title="Delete Commitment?"
          text="Are you sure you want to delete this commitment?"
          yes="DELETE"
          onYes={() => void remove()}
          onNo={() => setConfirm(false)}
        />
      )}
    </Screen>
  );
}
