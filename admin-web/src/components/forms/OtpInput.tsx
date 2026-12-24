/**
 * Component: OtpInput
 * Six-digit code input with auto-advance, backspace and paste.
 */

import { useEffect, useRef } from "react";

/** Renders the six code boxes. */
export function OtpInput({
  value,
  onChange,
}: {
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  /** Moves the cursor to a box. */
  function focus(index: number) {
    const safe = Math.max(0, Math.min(5, index));
    refs.current[safe]?.focus();
  }

  useEffect(() => {
    focus(0);
  }, []);
  return (
    <div
      className="otp"
      onPaste={(e) => {
        const d = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
        if (!d) return;
        e.preventDefault();
        onChange(Array.from({ length: 6 }, (_, i) => d[i] ?? ""));
        focus(d.length);
      }}
    >
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(n) => void (refs.current[i] = n)}
          className="otp-box"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          value={digit}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "").slice(-1);
            const next = [...value];
            next[i] = v;
            onChange(next);
            if (v) focus(i + 1);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !value[i]) focus(i - 1);
            if (e.key === "ArrowLeft") focus(i - 1);
            if (e.key === "ArrowRight") focus(i + 1);
          }}
        />
      ))}
    </div>
  );
}
