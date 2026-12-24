/**
 * Page: MeetingRoute
 * Start point and destination of an in-person meeting.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useSaver } from "../../hooks/useSaver";
import { LocationPicker } from "../Location/LocationPicker";
import { Clay } from "../../components/common/Clay";
import { Icon } from "../../components/common/Icon";
import { Screen } from "../../layouts/Screen";

/** Route screen. */
export function MeetingRoute({ id, title }: { id?: string; title: string }) {
  const { nav } = useApp();
  const { c, save, toast } = useSaver(id);
  const [from, setFrom] = useState(c?.myLocation ?? "Current location");
  const [to, setTo] = useState(c?.location ?? "Meeting location");
  /** Picks a place and stores it. */
  const choose = async (set: (v: string) => void) => {
    const l = (await nav.push(<LocationPicker />)) as string | undefined;
    if (l) set(l);
  };
  /** Renders one location card. */
  const tile = (
    label: string,
    v: string,
    icon: string,
    set: (v: string) => void,
  ) => (
    <Clay r={18}>
      <button className="tile" onClick={() => void choose(set)}>
        <Icon n={icon} />
        <div>
          <small>{label}</small>
          <b>{v}</b>
        </div>
        <Icon n="edit_location_alt" />
      </button>
    </Clay>
  );
  return (
    <Screen title={title}>
      <Clay r={26} a="#DDF3FF" b="#BFE6F8" className="route-map">
        <svg viewBox="0 0 300 300" aria-hidden="true">
          <path d="M54 225 Q126 54 246 84" />
          <circle cx="54" cy="225" r="10" fill="#1E9E68" />
          <circle cx="246" cy="84" r="10" fill="#D64A5E" />
        </svg>
        <div>
          <Icon n="alt_route" />
          <b>Route / Path</b>
        </div>
      </Clay>
      {tile("From location", from, "my_location", setFrom)}
      {tile("To location", to, "location_on", setTo)}
      <button
        className="btn block"
        onClick={() =>
          void save({ myLocation: from, location: to }, () =>
            toast("Route updated."),
          )
        }
      >
        <Icon n="navigation" /> SHOW ROUTE
      </button>
    </Screen>
  );
}
