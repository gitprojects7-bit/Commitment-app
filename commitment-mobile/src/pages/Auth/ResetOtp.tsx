/**
 * Page: ResetOtp
 * Verifies the password reset OTP.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { NewPassword } from "./NewPassword";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Steps } from "../../components/auth/Steps";
import { OtpBoxes } from "../../components/forms/OtpBoxes";

/** Reset OTP screen. */
export function ResetOtp({ identifier }: { identifier: string }) {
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
        ok = await backend.verifyResetOtp(identifier, code);
      }))
    )
      return;
    if (!ok) {
      setDigits(Array(6).fill(""));
      return oops("Incorrect OTP");
    }
    void nav.push(<NewPassword identifier={identifier} otp={code} />);
  }
  return (
    <Screen back center>
      <Clay className="auth-card">
        <Steps n={2} />
        <h1 className="brand sm">VERIFY OTP</h1>
        <p className="lead">
          Enter the 6-digit code sent for <b>{identifier}</b>
        </p>
        <OtpBoxes digits={digits} setDigits={setDigits} shake={shake} />
        <button className="btn block" disabled={busy} onClick={verify}>
          {busy ? "VERIFYING..." : "VERIFY"}
        </button>
        <button
          className="tb"
          disabled={busy}
          onClick={() =>
            void run(() => backend.sendResetOtp(identifier)).then(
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
