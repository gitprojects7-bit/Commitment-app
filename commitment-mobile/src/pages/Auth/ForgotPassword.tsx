/**
 * Page: ForgotPassword
 * Finds the account and sends a reset OTP.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { ResetOtp } from "./ResetOtp";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Steps } from "../../components/auth/Steps";
import { Field } from "../../components/forms/Field";
import { Icon } from "../../components/common/Icon";

/** Forgot password screen. */
export function ForgotPassword() {
  const { nav, run, toast, busy } = useApp();
  const [id, setId] = useState("");
  /** Requests the reset OTP. */
  async function next() {
    const value = id.trim();
    if (!value) return toast("Enter your user name, email or phone number");
    if (await run(() => backend.sendResetOtp(value)))
      void nav.push(<ResetOtp identifier={value} />);
  }
  return (
    <Screen back center>
      <Clay className="auth-card">
        <Steps n={1} />
        <h1 className="brand sm">FORGOT PASSWORD</h1>
        <p className="lead">
          Enter your user name, email or phone number. We will send an OTP to
          verify your account.
        </p>
        <Field label="User name, email or phone">
          <div className="in">
            <Icon n="person_outline" />
            <input
              autoCapitalize="none"
              autoCorrect="off"
              placeholder="User name, email or phone"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>
        </Field>
        <button className="btn block" disabled={busy} onClick={next}>
          {busy ? "CHECKING..." : "SEND OTP"}
        </button>
      </Clay>
    </Screen>
  );
}
