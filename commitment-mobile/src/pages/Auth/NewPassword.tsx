/**
 * Page: NewPassword
 * Sets a new password after OTP verification.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { Login } from "./Login";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Steps } from "../../components/auth/Steps";
import { PasswordInput } from "../../components/forms/PasswordInput";

/** New password screen. */
export function NewPassword({ identifier, otp }: { identifier: string; otp: string }) {
  const { nav, run, toast, busy } = useApp();
  const [pw, setPw] = useState("");
  const [again, setAgain] = useState("");
  /** Validates and saves the new password. */
  async function save() {
    if (pw.length < 8) return toast("Password must contain at least 8 characters");
    if (pw !== again) return toast("Passwords do not match");
    if (await run(() => backend.resetPassword(identifier, otp, pw))) {
      nav.reset(<Login />);
      toast("Password changed. Log in with your new password.");
    }
  }
  return (
    <Screen back center>
      <Clay className="auth-card">
        <Steps n={3} />
        <h1 className="brand sm">SET NEW PASSWORD</h1>
        <p className="lead">Use at least 8 characters</p>
        <PasswordInput
          label="New password"
          auto="new-password"
          value={pw}
          onChange={setPw}
        />
        <PasswordInput
          label="Confirm password"
          auto="new-password"
          value={again}
          onChange={setAgain}
        />
        <button className="btn block" disabled={busy} onClick={save}>
          {busy ? "PLEASE WAIT..." : "SAVE PASSWORD"}
        </button>
      </Clay>
    </Screen>
  );
}
