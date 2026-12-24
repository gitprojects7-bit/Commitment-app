/**
 * Component: PasswordInput
 * Password field with show / hide.
 */

import { useState } from "react";
import { Field } from "./Field";
import { Icon } from "../common/Icon";

/** Password field with show / hide. */
export function PasswordInput({
  label,
  value,
  onChange,
  auto,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  auto: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <Field label={label}>
      <div className="in">
        <Icon n="lock" />
        <input
          type={show ? "text" : "password"}
          autoComplete={auto}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          className="eye"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow(!show)}
        >
          <Icon n={show ? "visibility_off" : "visibility"} />
        </button>
      </div>
    </Field>
  );
}
