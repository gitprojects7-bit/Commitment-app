/**
 * Component: AccessSetup
 * Asks for notification, location and battery permissions.
 */

import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import type { PermKey } from "../../types/app.types";
import {
  batteryExempt,
  isNative,
  nativeCall,
  permissions,
} from "../../services/native/permissions";
import { Dialog } from "../common/Dialog";
import { Icon } from "../common/Icon";

/** Permission setup popup. */
export function AccessSetup({ onDone }: { onDone: () => void }) {
  const { toast } = useApp();
  const [on, setOn] = useState<Record<PermKey, boolean>>({
    notification: false,
    location: false,
    battery: false,
  });
  const [wait, setWait] = useState<PermKey | null>(null);
  const [batteryAsked, setBatteryAsked] = useState(false);
  const [notifPopup, setNotifPopup] = useState(false);
  useEffect(() => {
    if (!batteryAsked || on.battery) return;
    const check = () =>
      void batteryExempt()
        .then((ok) => ok && setOn((o) => ({ ...o, battery: true })))
        .catch(() => undefined);
    const t = window.setInterval(check, 800);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearInterval(t);
      document.removeEventListener("visibilitychange", check);
    };
  }, [batteryAsked, on.battery]);
  /** Requests one permission. */
  async function ask(k: PermKey) {
    if (wait || on[k]) return;
    setWait(k);
    try {
      if (
        k === "notification" &&
        isNative() &&
        (await nativeCall("LocalNotifications", "checkPermissions")).display ===
          "granted"
      )
        return setNotifPopup(true);
      const granted = await permissions[k]();
      setOn((o) => ({ ...o, [k]: granted }));
      if (k === "battery") setBatteryAsked(true);
      else if (!granted)
        toast("Permission was not granted. Allow it in phone settings and try again.");
    } catch (e) {
      console.error(e);
      const msg = String((e as { message?: unknown })?.message ?? e);
      toast(
        k === "location" && /location services/i.test(msg)
          ? "Turn on Location (GPS) from the top of your phone, then try again."
          : `Could not request ${k} access: ${msg}`,
      );
    } finally {
      setWait(null);
    }
  }
  const rows: [PermKey, string, string][] = [
    ["notification", "notifications_active", "Notification"],
    ["location", "location_on", "Location"],
    ["battery", "battery_charging_full", "Battery"],
  ];
  const all = on.notification && on.location && on.battery;
  return (
    <Dialog
      title="ACCESS SETUP"
      actions={
        <button className="btn block" disabled={!all || !!wait} onClick={onDone}>
          CONTINUE
        </button>
      }
    >
      <p className="muted ctr">All three are required for the app to work.</p>
      {rows.map(([k, icon, label]) => (
        <label className="switchrow" key={k}>
          <span className="chip sm">
            <Icon n={icon} />
          </span>
          <b>{label}</b>
          <input
            type="checkbox"
            role="switch"
            aria-label={label}
            checked={on[k]}
            disabled={wait !== null}
            onChange={() => void ask(k)}
          />
        </label>
      ))}
      {notifPopup && (
        <Dialog
          title="Allow notifications?"
          actions={
            <>
              <button className="btn out sm" onClick={() => setNotifPopup(false)}>
                DENY
              </button>
              <button
                className="btn sm"
                onClick={() => {
                  setNotifPopup(false);
                  setOn((o) => ({ ...o, notification: true }));
                }}
              >
                ALLOW
              </button>
            </>
          }
        >
          <p className="muted ctr">
            Commitment App will send you reminders for your commitments.
          </p>
        </Dialog>
      )}
    </Dialog>
  );
}
