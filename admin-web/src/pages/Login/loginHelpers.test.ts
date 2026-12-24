/**
 * Tests: Login helpers
 * Checks phone and contact validation and the form texts.
 */

import { describe, expect, it } from "vitest";
import {
  formHeading,
  isValidContact,
  isValidPhone,
  submitLabel,
} from "./loginHelpers";

describe("isValidPhone", () => {
  it("needs exactly 10 digits for India", () => {
    expect(isValidPhone("IN", "9876543210")).toBe(true);
    expect(isValidPhone("IN", "987654321")).toBe(false);
    expect(isValidPhone("IN", "98765432100")).toBe(false);
  });
  it("accepts 6 to 14 digits for other countries", () => {
    expect(isValidPhone("US", "123456")).toBe(true);
    expect(isValidPhone("US", "12345")).toBe(false);
    expect(isValidPhone("US", "123456789012345")).toBe(false);
  });
  it("rejects letters", () => {
    expect(isValidPhone("IN", "98765abcde")).toBe(false);
  });
});

describe("isValidContact", () => {
  it("accepts an email address", () => {
    expect(isValidContact(" a@b.com ")).toBe(true);
  });
  it("accepts a phone number with spaces, dashes or a plus sign", () => {
    expect(isValidContact("+91 98765-43210")).toBe(true);
  });
  it("rejects other text", () => {
    expect(isValidContact("hello")).toBe(false);
  });
});

describe("form texts", () => {
  it("returns the login heading and button", () => {
    expect(formHeading("login", "details", "")[0]).toBe("ADMIN LOGIN");
    expect(submitLabel("login", "details")).toBe("LOGIN");
  });
  it("names the target in the OTP step", () => {
    expect(formHeading("signup", "otp", "a@b.com")[1]).toContain("a@b.com");
  });
  it("labels each step of sign up and password reset", () => {
    expect(submitLabel("signup", "details")).toBe("SEND OTP");
    expect(submitLabel("signup", "otp")).toBe("VERIFY");
    expect(submitLabel("signup", "password")).toBe("CREATE ACCOUNT");
    expect(submitLabel("forgot", "password")).toBe("RESET PASSWORD");
  });
});
