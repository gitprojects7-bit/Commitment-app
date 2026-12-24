/**
 * Page: SetCredentials
 * Signup step 3: user name and password.
 */

import { useState } from "react";
import type { SignupDraft } from "../../types/app.types";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { Main } from "../../layouts/Main";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Steps } from "../../components/auth/Steps";
import { Field } from "../../components/forms/Field";
import { Icon } from "../../components/common/Icon";
import { PasswordInput } from "../../components/forms/PasswordInput";

/** Credentials screen. */
export function SetCredentials({ draft }: { draft: SignupDraft }) {
  const { nav, run, toast, busy, setUser } = useApp();
  const [username, setUsername] = useState("");
  const [pw, setPw] = useState("");
  const [again, setAgain] = useState("");
  /** Validates and creates the account. */
  async function finish() {
    const name = username.trim();
    if (!/^[A-Za-z0-9._-]{3,}$/.test(name))
      return toast("User name needs 3+ letters, numbers, . _ or -");
    if (pw.length < 8)
      return toast("Password must contain at least 8 characters");
    if (pw !== again) return toast("Passwords do not match");
    if (
      await run(async () => {
        setUser(
          await backend.register({ ...draft, username: name, password: pw }),
        );
      })
    )
      nav.reset(<Main popups created />);
  }
  return (
    <Screen back center>
      <Clay className="auth-card">
        <Steps n={3} />
        <h1 className="brand sm">SET UP LOGIN</h1>
        <p className="lead">Choose your user name and password</p>
        <Field label="User name">
          <div className="in">
            <Icon n="person_outline" />
            <input
              autoCapitalize="none"
              autoComplete="username"
              placeholder="User name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
        </Field>
        <PasswordInput
          label="Password"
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
        <button className="btn block" disabled={busy} onClick={finish}>
          {busy ? "PLEASE WAIT..." : "CREATE ACCOUNT"}
        </button>
      </Clay>
    </Screen>
  );
}
