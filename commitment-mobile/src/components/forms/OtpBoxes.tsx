/**
 * Component: OtpBoxes
 * Six-digit OTP input.
 */

import { useRef } from "react";

/** Six-digit OTP input. */
export function OtpBoxes({
  digits,
  setDigits,
  shake,
}: {
  digits: string[];
  setDigits: (d: string[]) => void;
  shake: boolean;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  /** Moves the cursor to a box. */
  const focus = (i: number) =>
    refs.current[Math.max(0, Math.min(5, i))]?.focus();
  return (
    <div className={`otpbox ${shake ? "shake" : ""}`}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={d ? "filled" : ""}
          inputMode="numeric"
          maxLength={6}
          aria-label={`Digit ${i + 1}`}
          autoComplete={i === 0 ? "one-time-code" : "off"}
          value={d}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            if (!v) return setDigits(digits.map((x, j) => (j === i ? "" : x)));
            if (v.length > 1) {
              const n = [...digits];
              v.slice(0, 6 - i)
                .split("")
                .forEach((ch, k) => {
                  n[i + k] = ch;
                });
              setDigits(n);
              return focus(i + v.length);
            }
            setDigits(digits.map((x, j) => (j === i ? v : x)));
            focus(i + 1);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !d) focus(i - 1);
          }}
        />
      ))}
    </div>
  );
}
