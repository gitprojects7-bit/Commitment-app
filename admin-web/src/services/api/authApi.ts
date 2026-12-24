/**
 * Service: Authentication API
 * Placeholder until connected to the backend.
 */

import { delay } from "./delay";

/** Authentication requests. */
export const authApi = {
  /** POST /auth/login. TODO (backend): return true for valid credentials. */
  async login(_email: string, _password: string): Promise<boolean> {
    await delay(600);
    return false;
  },
  /** POST /auth/otp/send. TODO (backend): email a 6-digit code. */
  async sendOtp(_email: string): Promise<void> {
    await delay(500);
  },
  /** POST /auth/otp/verify. TODO (backend): return true for a correct code. */
  async verifyOtp(_email: string, _code: string): Promise<boolean> {
    await delay(400);
    return false;
  },
  /** POST /auth/register. TODO (backend): create the account. Phone includes dial code. */
  async register(_admin: {
    name: string;
    role: string;
    phone: string;
    email: string;
    password: string;
  }): Promise<void> {
    await delay(300);
  },
  /** POST /auth/password/forgot (suggested). TODO (backend): send a reset code. */
  async sendResetOtp(_identifier: string): Promise<void> {
    await delay(500);
  },
  /** POST /auth/password/verify (suggested). TODO (backend): check the reset code. */
  async verifyResetOtp(_identifier: string, _code: string): Promise<boolean> {
    await delay(400);
    return false;
  },
  /** POST /auth/password/reset (suggested). TODO (backend): change the password. */
  async resetPassword(
    _identifier: string,
    _code: string,
    _password: string,
  ): Promise<void> {
    await delay(300);
  },
};
