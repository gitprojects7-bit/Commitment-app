/**
 * Page: Login
 * Sign in with email or user name and password.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { Main } from "../../layouts/Main";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Brand } from "../../components/auth/Brand";
import { Field } from "../../components/forms/Field";
import { Icon } from "../../components/common/Icon";
import { PasswordInput } from "../../components/forms/PasswordInput";
import { ForgotPassword } from "./ForgotPassword";
import { SignupDetails } from "./SignupDetails";

/** Login screen. */
export function Login() {
  const { nav, run, toast, busy, setUser } = useApp();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  /** Validates the inputs and signs in. */
  async function submit() {
    if (!id.trim() || !pw)
      return toast("Enter your email or user name and password");
    if (
      await run(async () => {
        setUser(await backend.login(id.trim(), pw));
      })
    )
      nav.reset(<Main popups />);
  }
  return (
    <Screen back={false} center>
      <Clay className="auth-card">
        <Brand />
        <Field label="Email or user name">
          <div className="in">
            <Icon n="person_outline" />
            <input
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="username"
              placeholder="Email or user name"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>
        </Field>
        <PasswordInput
          label="Password"
          auto="current-password"
          value={pw}
          onChange={setPw}
        />
        <div className="forgot">
          <button
            type="button"
            className="tb"
            onClick={() => void nav.push(<ForgotPassword />)}
          >
            Forgot password?
          </button>
        </div>
        <button className="btn block" disabled={busy} onClick={submit}>
          {busy ? "PLEASE WAIT..." : "LOGIN"}
        </button>
        <p className="switch">
          New here?{" "}
          <button
            className="tb"
            onClick={() => void nav.push(<SignupDetails />)}
          >
            Create account
          </button>
        </p>
      </Clay>
    </Screen>
  );
}
