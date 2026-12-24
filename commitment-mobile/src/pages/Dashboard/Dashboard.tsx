/**
 * Page: Dashboard
 * Home screen with the saved commitments summary.
 */

import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { backend, ServiceNotConfiguredError } from "../../services/api/backend";
import type { Commitment, CType } from "../../types/app.types";
import { Clay } from "../../components/common/Clay";
import { fmtTime, pad } from "../../utils/format";
import { Details } from "../Commitments/Details";
import { Screen } from "../../layouts/Screen";
import { Subscription } from "../Subscription/Subscription";
import { Icon } from "../../components/common/Icon";
import { DAYS, MONTHS } from "../../constants/index";
import { NewCommitment } from "../Commitments/NewCommitment";
import { AccessSetup } from "../../components/modals/AccessSetup";

/** Home screen content. */
export function Dashboard({
  popups = false,
  created = false,
}: {
  popups?: boolean;
  created?: boolean;
}) {
  const { nav, user, items, setItems, toast } = useApp();
  const [now, setNow] = useState(new Date());
  const [access, setAccess] = useState(popups);
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    backend
      .fetchCommitments()
      .then(setItems)
      .catch((e) => {
        if (!(e instanceof ServiceNotConfiguredError))
          toast("Could not load your commitments.");
      });
    if (created) toast("Account created successfully.");
    return () => clearInterval(t);
  }, []);
  const hour = now.getHours();
  /** Formats the date and time of a commitment. */
  const when = (c: Commitment) =>
    c.date ? new Date(`${c.date}T${c.time ?? "23:59"}:00`) : null;
  /** Renders the commitments of one type. */
  const group = (type: CType, label: string) => {
    const rows = items
      .filter((c) => c.type === type && (!when(c) || when(c)! >= now))
      .sort(
        (a, b) =>
          (when(a)?.getTime() ?? Infinity) - (when(b)?.getTime() ?? Infinity),
      )
      .slice(0, 5);
    return (
      <Clay r={22} className="group" key={type}>
        <h3>{label}</h3>
        {rows.length === 0 ? (
          <p className="muted">No upcoming commitments</p>
        ) : (
          rows.map((c) => (
            <div className="urow" key={c.id}>
              <b className="ut">{c.time ? fmtTime(c.time) : "--:--"}</b>
              <span>{c.title}</span>
              <button
                className="tb"
                onClick={() => void nav.push(<Details id={c.id} />)}
              >
                View
              </button>
            </div>
          ))
        )}
      </Clay>
    );
  };
  return (
    <Screen>
      <Clay r={26} className="hello" b="#D6F0FF">
        <div>
          <p className="muted">
            {hour < 12
              ? "Good morning"
              : hour < 17
                ? "Good afternoon"
                : "Good evening"}
          </p>
          <h1>{user?.name ?? ""}</h1>
          <button
            className="btn out sm"
            onClick={() => void nav.push(<Subscription />)}
          >
            <Icon n="workspace_premium" />
            {user?.subscriptionActive
              ? `${user.subscriptionPlan} subscription`
              : "Subscribe now"}
          </button>
        </div>
        <Clay r={16} a="#E8F8FF" b="#BFE6F8" className="clock">
          <b>{fmtTime(`${now.getHours()}:${now.getMinutes()}`)}</b>
          <span>{DAYS[now.getDay()]}</span>
          <span>
            {pad(now.getDate())} {MONTHS[now.getMonth()]} {now.getFullYear()}
          </span>
        </Clay>
      </Clay>
      <h2 className="sect">Upcoming Commitments</h2>
      {group("task", "Task")}
      {group("online", "Online")}
      {group("inPerson", "In-Person")}
      <button
        className="btn block"
        onClick={() => void nav.push(<NewCommitment />)}
      >
        <Icon n="add" /> NEW COMMITMENT
      </button>
      {access && <AccessSetup onDone={() => setAccess(false)} />}
    </Screen>
  );
}
