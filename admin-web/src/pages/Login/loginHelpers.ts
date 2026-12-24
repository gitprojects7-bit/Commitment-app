/**
 * File: Login helpers
 * Text and validation used by the Login page.
 */

import { EMAIL_PATTERN } from "../../constants/validation";

/** Steps of the sign up flow. */
export type SignUpStep = "details" | "otp" | "password";

/** Which form is on screen. */
export type AuthMode = "login" | "signup" | "forgot";

/** India needs 10 digits; other countries accept 6 to 14. */
export function isValidPhone(country: string, digits: string): boolean {
  if (country === "IN") return /^\d{10}$/.test(digits);
  return /^\d{6,14}$/.test(digits);
}

/** Accepts an email address or a phone number. */
export function isValidContact(value: string): boolean {
  const text = value.trim();
  if (EMAIL_PATTERN.test(text)) return true;
  return /^\+?\d{6,15}$/.test(text.replace(/[\s-]/g, ""));
}

/** Returns the title and subtitle for the current step. */
export function formHeading(
  mode: AuthMode,
  step: SignUpStep,
  target: string,
): [string, string] {
  if (mode === "login") {
    return ["ADMIN LOGIN", "Sign in to continue to the admin workspace."];
  }
  if (mode === "forgot") {
    if (step === "details") {
      return [
        "FORGOT PASSWORD",
        "Enter your email or phone number to receive a code.",
      ];
    }
    if (step === "otp") {
      return ["VERIFY YOUR IDENTITY", `Enter the 6-digit code sent to ${target}.`];
    }
    return ["RESET YOUR PASSWORD", "Choose a new password for your account."];
  }
  if (step === "details") {
    return ["CREATE ADMIN ACCOUNT", "Register an administrator account."];
  }
  if (step === "otp") {
    return ["VERIFY YOUR EMAIL", `Enter the 6-digit code sent to ${target}.`];
  }
  return ["SET YOUR PASSWORD", "Choose a password to finish creating your account."];
}

/** Returns the main button text. */
export function submitLabel(mode: AuthMode, step: SignUpStep): string {
  if (mode === "login") return "LOGIN";
  if (step === "details") return "SEND OTP";
  if (step === "otp") return "VERIFY";
  return mode === "forgot" ? "RESET PASSWORD" : "CREATE ACCOUNT";
}
