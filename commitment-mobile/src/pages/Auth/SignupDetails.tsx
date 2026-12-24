/**
 * Page: SignupDetails
 * Signup step 1: collects the basic details.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import type { SignupDraft } from "../../types/app.types";
import { EMAIL_RE } from "../../constants/index";
import { backend } from "../../services/api/backend";
import { OtpScreen } from "./OtpScreen";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Steps } from "../../components/auth/Steps";
import { Field } from "../../components/forms/Field";
import { Icon } from "../../components/common/Icon";

/** Signup details screen. */
export function SignupDetails() {
  const { nav, run, toast, busy } = useApp();
  const [f, setF] = useState<SignupDraft>({ name: "", mobile: "", email: "" });
  /** Validates the details and requests an OTP. */
  async function next() {
    if (!f.name.trim()) return toast("Enter your name");
    if (!/^[+0-9() .-]{7,15}$/.test(f.mobile.trim()))
      return toast("Enter a valid phone number");
    if (!EMAIL_RE.test(f.email.trim()))
      return toast("Enter a valid email address");
    const draft = {
      name: f.name.trim(),
      mobile: f.mobile.trim(),
      email: f.email.trim(),
    };
    if (await run(() => backend.sendOtp(draft.email)))
      void nav.push(<OtpScreen draft={draft} />);
  }
  const rows: [keyof SignupDraft, string, string, string, string][] = [
    ["name", "Name", "person_outline", "text", "name"],
    ["mobile", "Phone number", "phone", "tel", "tel"],
    ["email", "Email", "email", "email", "email"],
  ];
  return (
    <Screen back center>
      <Clay className="auth-card">
        <Steps n={1} />
        <h1 className="brand sm">CREATE ACCOUNT</h1>
        <p className="lead">Tell us about you</p>
        {rows.map(([k, label, icon, type, ac]) => (
          <Field key={k} label={label}>
            <div className="in">
              <Icon n={icon} />
              <input
                type={type}
                autoComplete={ac}
                placeholder={label}
                value={f[k]}
                onChange={(e) => setF({ ...f, [k]: e.target.value })}
              />
            </div>
          </Field>
        ))}
        <button className="btn block" disabled={busy} onClick={next}>
          {busy ? "SENDING..." : "SEND OTP"}
        </button>
      </Clay>
    </Screen>
  );
}
