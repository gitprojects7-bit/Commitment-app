/**
 * Page: OtpScreen
 * Signup step 2: verifies the email with a 6-digit OTP.
 */

import { useState } from "react";
import type { SignupDraft } from "../../types/app.types";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { SetCredentials } from "./SetCredentials";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Steps } from "../../components/auth/Steps";
import { OtpBoxes } from "../../components/forms/OtpBoxes";

/** Email verification screen. */
export function OtpScreen({ draft }: { draft: SignupDraft }) {
  const { nav, run, toast, busy } = useApp();
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [shake, setShake] = useState(false);
  /** Shakes the boxes and shows an error. */
  const oops = (m: string) => {
    setShake(true);
    window.setTimeout(() => setShake(false), 450);
    toast(m);
  };
  /** Checks the entered OTP. */
  async function verify() {
    const code = digits.join("");
    if (code.length < 6) return oops("Please enter the 6-digit OTP");
    let ok = false;
    if (
      !(await run(async () => {
        ok = await backend.verifyOtp(draft.email, code);
      }))
    )
      return;
    if (!ok) {
      setDigits(Array(6).fill(""));
      return oops("Incorrect OTP");
    }
    void nav.push(<SetCredentials draft={draft} />);
  }
  return (
    <Screen back center>
      <Clay className="auth-card">
        <Steps n={2} />
        <h1 className="brand sm">VERIFY EMAIL</h1>
        <p className="lead">
          Enter the 6-digit code sent to <b>{draft.email}</b>
        </p>
        <OtpBoxes digits={digits} setDigits={setDigits} shake={shake} />
        <button className="btn block" disabled={busy} onClick={verify}>
          {busy ? "VERIFYING..." : "VERIFY"}
        </button>
        <button
          className="tb"
          disabled={busy}
          onClick={() =>
            void run(() => backend.sendOtp(draft.email)).then(
              (ok) => ok && toast("OTP sent again."),
            )
          }
        >
          Resend OTP
        </button>
      </Clay>
    </Screen>
  );
}
