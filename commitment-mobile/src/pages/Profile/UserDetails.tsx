/**
 * Page: UserDetails
 * Profile menu, user information, support and settings.
 */

import { useState } from "react";
import type { ProfileSection } from "../../types/app.types";
import { useApp } from "../../context/AppContext";
import { Clay } from "../../components/common/Clay";
import { Icon } from "../../components/common/Icon";
import { backend, ServiceNotConfiguredError } from "../../services/api/backend";
import { setAccessToken } from "../../services/api/http";
import { Login } from "../Auth/Login";
import { Screen } from "../../layouts/Screen";
import { Field } from "../../components/forms/Field";
import { Select } from "../../components/forms/Select";
import { Confirm } from "../../components/common/Confirm";

/** Shows the chosen profile section. */
export function UserDetails({ sec = "menu" }: { sec?: ProfileSection }) {
  const {
    nav,
    setTab,
    user,
    setUser,
    setItems,
    dark,
    setDark,
    tone,
    setTone,
    run,
    toast,
    busy,
  } = useApp();
  /** Opens a profile section. */
  const open = (s: ProfileSection) => void nav.push(<UserDetails sec={s} />);
  const [confirm, setConfirm] = useState(false);
  const [s, setS] = useState({
    name: user?.name ?? "",
    contact: user?.email ?? "",
    remarks: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const titles = {
    menu: "Profile",
    info: "Personal information",
    support: "Customer support",
    settings: "Settings",
  };
  /** Renders one menu row. */
  const item = (icon: string, label: string, go: () => void, red?: boolean) => (
    <Clay r={18} b="#E0F4FF" key={label}>
      <button className={`menuitem ${red ? "red" : ""}`} onClick={go}>
        <Icon n={icon} />
        <b>{label}</b>
        <Icon n="chevron_right" />
      </button>
    </Clay>
  );
  /** Sends the support request. */
  async function submit() {
    if (!s.name.trim()) return toast("Enter your username");
    if (!s.contact.trim()) return toast("Enter your email or phone number");
    if (!s.remarks.trim()) return toast("Enter your remarks");
    if (
      await run(() =>
        backend.submitSupportRequest({
          username: s.name.trim(),
          contact: s.contact.trim(),
          remarks: s.remarks.trim(),
          attachmentName: file?.name,
        }),
      )
    ) {
      setS({ ...s, remarks: "" });
      setFile(null);
      toast("Support request submitted.");
    }
  }
  /** Signs the user out. */
  async function logout() {
    setConfirm(false);
    if (
      !(await run(async () => {
        try {
          await backend.logout();
        } catch (e) {
          if (!(e instanceof ServiceNotConfiguredError)) throw e;
        }
      }))
    )
      return;
    setAccessToken(null);
    setUser(null);
    setItems([]);
    setTab(0);
    nav.reset(<Login />);
  }
  /** Renders one information row. */
  const info = (icon: string, label: string, v: string) => (
    <Clay r={18} b="#E0F4FF" className="info" key={label}>
      <span className="chip sm">
        <Icon n={icon} />
      </span>
      <div>
        <small>{label}</small>
        <b>{v}</b>
      </div>
    </Clay>
  );
  return (
    <Screen title={titles[sec]}>
      <Clay r={26} className="form">
        <Clay r={22} a="#BFEAFF" b="#8EDBFF" className="hero">
          <Icon n="account_circle" />
        </Clay>
        <h1 className="ctr sm">{user?.name ?? "Your profile"}</h1>
        <p className="muted ctr">
          {sec === "menu" ? "Manage your account" : titles[sec]}
        </p>
        {!user ? (
          <p>No profile details available.</p>
        ) : sec === "menu" ? (
          <>
            {item("person_outline", "Personal information", () =>
              open("info"),
            )}
            {item("support_agent", "Customer support", () => open("support"))}
            {item("settings", "Settings", () => open("settings"))}
            {item("logout", "Log out", () => setConfirm(true), true)}
          </>
        ) : sec === "info" ? (
          <>
            {info("person_outline", "User name", user.name)}
            {info("phone", "Phone number", user.mobile)}
            {info("email", "Email", user.email)}
          </>
        ) : sec === "support" ? (
          <>
            <Field label="Username">
              <input
                className="in"
                value={s.name}
                onChange={(e) => setS({ ...s, name: e.target.value })}
              />
            </Field>
            <Field label="Email or phone">
              <input
                className="in"
                value={s.contact}
                onChange={(e) => setS({ ...s, contact: e.target.value })}
              />
            </Field>
            <Field label="Remarks">
              <textarea
                className="in"
                rows={4}
                value={s.remarks}
                onChange={(e) => setS({ ...s, remarks: e.target.value })}
              />
            </Field>
            <label className="btn out block filebtn">
              <Icon n="attach_file" />
              {file?.name ?? "Attach proof (optional)"}
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>
            <button className="btn block" disabled={busy} onClick={submit}>
              SUBMIT
            </button>
          </>
        ) : (
          <>
            <h4 className="sl">THEME</h4>
            <label className="check">
              <input
                type="checkbox"
                checked={!dark}
                onChange={() => setDark(false)}
              />
              Light mode
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={dark}
                onChange={() => setDark(true)}
              />
              Dark mode
            </label>
            <h4 className="sl">NOTIFICATION TONE</h4>
            <Select
              label="Notification tone"
              value={tone}
              options={["Default", "Chime", "Bell", "Soft"]}
              onChange={setTone}
            />
          </>
        )}
      </Clay>
      {confirm && (
        <Confirm
          title="Log out?"
          text="You will return to the welcome screen."
          yes="LOG OUT"
          onYes={() => void logout()}
          onNo={() => setConfirm(false)}
        />
      )}
    </Screen>
  );
}
