/**
 * Page: LocationPicker
 * Search for a place or use the current location.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { Screen } from "../../layouts/Screen";
import { Icon } from "../../components/common/Icon";
import { Clay } from "../../components/common/Clay";

/** Place selection screen. */
export function LocationPicker() {
  const { nav, run, toast } = useApp();
  const [text, setText] = useState("");
  const [found, setFound] = useState(false);
  const [places, setPlaces] = useState<string[]>([]);
  /** Searches places for the typed text. */
  async function search(v: string) {
    setText(v);
    setFound(false);
    setPlaces([]);
    if (!v.trim()) return;
    try {
      const p = await backend.searchPlaces(v.trim());
      setPlaces(p);
    } catch {
      setPlaces([]);
    }
  }
  /** Gets the current location. */
  async function locate() {
    let loc: string | null = null;
    if (
      !(await run(async () => {
        loc = await backend.currentLocation();
      }))
    )
      return;
    if (!loc) return toast("Current location is not available.");
    setText(loc);
    setFound(true);
    setPlaces([]);
  }
  return (
    <Screen title="Choose location">
      <div className="in search">
        <Icon n="search" />
        <input
          placeholder="Search for a place"
          value={text}
          onChange={(e) => void search(e.target.value)}
        />
      </div>
      {places.length > 0 && (
        <Clay r={18} b="#E0F4FF">
          {places.map((p) => (
            <button
              className="place"
              key={p}
              onClick={() => {
                setText(p);
                setPlaces([]);
              }}
            >
              <Icon n="place" />
              {p}
            </button>
          ))}
        </Clay>
      )}
      <Clay r={28} a="#DDF3FF" b="#BFE6F8" className="map">
        <small>MAP</small>
        <span className="pin">
          <Icon n="location_pin" />
        </span>
        <b>{text.trim() || "No location selected"}</b>
        <button className="fab" aria-label="My location" onClick={locate}>
          <Icon n="my_location" />
        </button>
        <em>My location</em>
      </Clay>
      <p className="muted center-t">
        {found
          ? "📍 Location detected"
          : "Search for a place or use My location"}
      </p>
      <button
        className="btn block"
        onClick={() =>
          text.trim() ? nav.pop(text.trim()) : toast("Please enter a location")
        }
      >
        CONFIRM LOCATION
      </button>
      <button className="btn out block" onClick={() => nav.pop()}>
        CANCEL
      </button>
    </Screen>
  );
}
