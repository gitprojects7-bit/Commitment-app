/**
 * Page: Login
 * Sign in, create account and forgot password. Brand on the left, form on the right.
 */

import { useEffect, useState, type FormEvent } from "react";
import { Dropdown } from "../../components/common/Dropdown";
import { Icon } from "../../components/common/Icon";
import { OtpInput } from "../../components/forms/OtpInput";
import { COUNTRIES } from "../../constants/countries";
import { EMAIL_PATTERN } from "../../constants/validation";
import { authApi } from "../../services/api/authApi";
import { ApiError } from "../../services/http";
import {
  formHeading,
  isValidContact,
  isValidPhone,
  submitLabel,
  type AuthMode,
  type SignUpStep,
} from "./loginHelpers";

/** Controls all login screen steps. */
export function Login({ onSuccess }: { onSuccess: () => void }) {
  const [signup, setSignup] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [remember, setRemember] = useState(false);
  const [step, setStep] = useState<SignUpStep>("details");
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [country, setCountry] = useState("IN");
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    identifier: "",
    name: "",
    role: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });

  const dial = COUNTRIES.find((c) => c[0] === country)?.[2] ?? "+91";
  /** Returns six empty code boxes. */
  const blankOtp = () => Array(6).fill("");
  const mode: AuthMode = forgot ? "forgot" : signup ? "signup" : "login";
  const canGoBack = mode === "forgot" || (mode === "signup" && step !== "details");
  /** Switches between sign in and sign up. */
  function reset(next: boolean) {
    setSignup(next);
    setForgot(false);
    setStep("details");
    setOtp(blankOtp());
    setMessage("");
  }
  /** Opens the forgot password form. */
  function openForgot() {
    setSignup(false);
    setForgot(true);
    setStep("details");
    setOtp(blankOtp());
    setMessage("");
  }
  /** Goes back one step. */
  function goBack() {
    setMessage("");
    if (step === "password") {
      setOtp(blankOtp());
      setStep("otp");
      return;
    }
    if (step === "otp") {
      setOtp(blankOtp());
      setStep("details");
      return;
    }
    reset(false);
  }
  /** Requests a new verification code. */
  async function resend() {
    if (wait > 0) return;
    setBusy(true);
    try {
      if (forgot) await authApi.sendResetOtp(form.identifier.trim());
      else await authApi.sendOtp(form.email.trim());
      setOtp(blankOtp());
      setWait(30);
      setMessage("");
    } catch (e) {
      showFailure(e);
    } finally {
      setBusy(false);
    }
  }
  /** Shows a server error, or a general message for any other failure. */
  function showFailure(e: unknown) {
    setMessage(
      e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
    );
  }
  /** Handles each forgot password step. */
  async function submitForgot() {
    const identifier = form.identifier.trim();
    if (step === "details") {
      if (!isValidContact(identifier)) {
        return setMessage("Enter a valid email address or phone number");
      }
      setBusy(true);
      await authApi.sendResetOtp(identifier);
      setBusy(false);
      setOtp(blankOtp());
      setWait(30);
      setStep("otp");
      return;
    }
    if (step === "otp") {
      const code = otp.join("");
      if (code.length < 6) return setMessage("Enter the 6-digit code");
      setBusy(true);
      const ok = await authApi.verifyResetOtp(identifier, code);
      setBusy(false);
      if (!ok) {
        setOtp(blankOtp());
        return setMessage("Invalid code. Please try again.");
      }
      setStep("password");
      return;
    }
    if (form.password.length < 8)
      return setMessage("Password must contain at least 8 characters");
    if (form.password !== form.confirm)
      return setMessage("Passwords do not match");
    setBusy(true);
    await authApi.resetPassword(identifier, otp.join(""), form.password);
    setBusy(false);
    reset(false);
    setForm({ ...form, identifier: "", password: "", confirm: "" });
    setMessage(
      "Password updated. Please sign in.",
    );
  }
  /** Validates the form, runs the step and reports any failure. */
  async function submit(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      await runSubmit();
    } catch (err) {
      showFailure(err);
    } finally {
      setBusy(false);
    }
  }
  /** Handles each sign in or sign up step. */
  async function runSubmit() {
    if (forgot) {
      await submitForgot();
      return;
    }
    const email = form.email.trim();
    if (!signup) {
      if (!EMAIL_PATTERN.test(email)) return setMessage("Enter a valid email address");
      if (form.password.length < 8)
        return setMessage("Password must contain at least 8 characters");
      setBusy(true);
      const ok = await authApi.login(email, form.password);
      setBusy(false);
      if (ok) onSuccess();
      else setMessage("Invalid email or password.");
      return;
    }
    if (step === "details") {
      if (!form.name.trim() || !form.role.trim())
        return setMessage("Name and role are required");
      if (!isValidPhone(country, form.phone)) {
        return setMessage("Enter a valid phone number");
      }
      if (!EMAIL_PATTERN.test(email)) return setMessage("Enter a valid email address");
      setBusy(true);
      await authApi.sendOtp(email);
      setBusy(false);
      setOtp(blankOtp());
      setWait(30);
      setStep("otp");
      return;
    }
    if (step === "otp") {
      const code = otp.join("");
      if (code.length < 6) return setMessage("Enter the 6-digit code");
      setBusy(true);
      const ok = await authApi.verifyOtp(email, code);
      setBusy(false);
      if (!ok) {
        setOtp(blankOtp());
        return setMessage("Invalid code. Please try again.");
      }
      setStep("password");
      return;
    }
    if (form.password.length < 8)
      return setMessage("Password must contain at least 8 characters");
    if (form.password !== form.confirm)
      return setMessage("Passwords do not match");
    setBusy(true);
    await authApi.register({
      name: form.name.trim(),
      role: form.role.trim(),
      phone: `${dial}${form.phone}`,
      email,
      password: form.password,
    });
    setBusy(false);
    onSuccess();
  }
  const head = formHeading(
    mode,
    step,
    forgot ? form.identifier.trim() : form.email.trim(),
  );
  /** Country selector and phone number input. */
  const phoneField = (
    <div className="field-box">
      <Icon name="phone" />
      <span className="field-body">
        <small>Phone</small>
        <span className="phone-row">
          <Dropdown
            className="cc"
            label="Country code"
            items={COUNTRIES.map(([k, n, d]) => [k, `${n} (${d})`])}
            value={country}
            onSelect={setCountry}
          >
            <span>{dial}</span>
            <Icon name="keyboard_arrow_down" />
          </Dropdown>
          <input
            type="tel"
            inputMode="numeric"
            placeholder="Enter phone number"
            maxLength={14}
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })
            }
          />
        </span>
      </span>
    </div>
  );

  /** Renders one labelled input. */
  const field = (
    key: keyof typeof form,
    label: string,
    icon: string,
    hint: string,
    type = "text",
  ) => (
    <label className="field-box">
      <Icon name={icon} />
      <span className="field-body">
        <small>{label}</small>
        <input
          type={type}
          placeholder={hint}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      </span>
      {key === "password" && (
        <button
          type="button"
          className="icon-btn"
          aria-label="Toggle password"
          onClick={() => setShow(!show)}
        >
          <Icon name={show ? "visibility_off" : "visibility"} />
        </button>
      )}
    </label>
  );

  return (
    <div className="login">
      <section className="brand-panel">
        <div className="brand">
          <span className="logo">
            <Icon name="check_circle" />
          </span>
          COMMITMENT APP
        </div>
        <div className="brand-copy">
          <h1>
            One clear view of
            <br />
            every commitment.
          </h1>
          <p>
            Manage users, commitments, activity, subscriptions and operational
            health from one professional workspace.
          </p>
        </div>
        <span className="bubble big" />
        <span className="bubble small" />
      </section>
      <section className="auth-panel">
        <form key={`${mode}-${step}`} onSubmit={submit} noValidate>
          {canGoBack && (
            <button
              type="button"
              className="back-btn"
              disabled={busy}
              onClick={goBack}
            >
              <Icon name="arrow_back" />
              Back
            </button>
          )}
          <h2>{head[0]}</h2>
          <p className="muted">{head[1]}</p>
          {mode === "login" && (
            <>
              {field("email", "Email", "email", "Enter email", "email")}
              {field(
                "password",
                "Password",
                "lock",
                "Enter password",
                show ? "text" : "password",
              )}
              <div className="login-options">
                <label className="remember">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="forgot"
                  onClick={openForgot}
                >
                  Forgot password?
                </button>
              </div>
            </>
          )}
          {forgot && step === "details" && (
            <>
              {field(
                "identifier",
                "Email or phone",
                "email",
                "Enter email or phone number",
              )}
            </>
          )}
          {signup && step === "details" && (
            <>
              {field("name", "Name", "person", "Admin name")}
              {field("role", "Role", "admin_panel_settings", "Super Admin")}
              {phoneField}
              {field("email", "Email", "email", "Enter email", "email")}
            </>
          )}
          {mode !== "login" && step === "otp" && (
            <>
              <OtpInput value={otp} onChange={setOtp} />
              <div className="otp-actions">
                <button
                  type="button"
                  className="forgot"
                  onClick={goBack}
                >
                  {forgot ? "Change email or phone" : "Change email"}
                </button>
                <button
                  type="button"
                  className="forgot"
                  disabled={busy || wait > 0}
                  onClick={() => void resend()}
                >
                  {wait > 0 ? `Resend in ${wait}s` : "Resend OTP"}
                </button>
              </div>
            </>
          )}
          {mode !== "login" && step === "password" && (
            <>
              {field(
                "password",
                forgot ? "New password" : "Password",
                "lock",
                "Enter password",
                show ? "text" : "password",
              )}
              {field(
                "confirm",
                forgot ? "Confirm new password" : "Confirm password",
                "lock",
                "Re-enter password",
                show ? "text" : "password",
              )}
            </>
          )}
          {message && (
            <p className="message" role="alert">
              {message}
            </p>
          )}
          <button className="btn full" disabled={busy}>
            {busy ? <span className="spinner" /> : submitLabel(mode, step)}
          </button>
          <div className="or">
            <span>or</span>
          </div>
          <button
            type="button"
            className="link"
            disabled={busy}
            onClick={() => reset(mode === "login")}
          >
            {mode === "login" ? "Create admin account" : "Already have an account? Sign in"}
          </button>
        </form>
      </section>
    </div>
  );
}
