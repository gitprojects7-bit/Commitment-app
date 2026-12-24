/**
 * Service: Backend API
 * All server calls in one place. TODO (backend): connect the REST endpoints here.
 * Auth and data methods throw "not configured" until connected.
 */

import type {
  RegisterRequest,
  UserProfile,
  Commitment,
  SubscribeRequest,
  SupportRequest,
  ReminderSettings,
} from "../../types/app.types";

import { ServiceNotConfiguredError } from "./errors";
import { API_BASE_URL } from "./http";

export { UserFacingError, ServiceNotConfiguredError } from "./errors";

/** Server address, read from the VITE_API_URL environment variable. */
export const API_CONFIG = { baseUrl: API_BASE_URL };
/** Throws the "not configured" error. */
const unavailable = (name: string): never => {
  throw new ServiceNotConfiguredError(
    `${name} is not configured yet. Backend integration is required.`,
  );
};
/** All backend requests. */
export const backend = {
  /** Signs in with email or user name and password. */
  async login(_identifier: string, _password: string): Promise<UserProfile> {
    return unavailable("Login");
  },
  /** Signup: sends an OTP to a new email address. */
  async sendOtp(_contact: string): Promise<void> {
    return unavailable("OTP service");
  },
  /** Verifies the signup OTP. */
  async verifyOtp(_contact: string, _otp: string): Promise<boolean> {
    return unavailable("OTP verification");
  },
  /** Creates a new account. */
  async register(_request: RegisterRequest): Promise<UserProfile> {
    return unavailable("Registration");
  },
  /** Finds the account and sends a reset OTP. */
  async sendResetOtp(_identifier: string): Promise<void> {
    return unavailable("Password reset");
  },
  /** Verifies the reset OTP. */
  async verifyResetOtp(_identifier: string, _otp: string): Promise<boolean> {
    return unavailable("Password reset verification");
  },
  /** Sets a new password. The server must verify the OTP again. */
  async resetPassword(
    _identifier: string,
    _otp: string,
    _password: string,
  ): Promise<void> {
    return unavailable("Password reset");
  },
  /** Returns the signed-in user. Used to restore the session after the app restarts. */
  async fetchProfile(): Promise<UserProfile> {
    return unavailable("Profile");
  },
  /** Ends the session. */
  async logout(): Promise<void> {
    return unavailable("Logout");
  },
  /** Returns the saved commitments. */
  async fetchCommitments(): Promise<Commitment[]> {
    return unavailable("Commitment listing");
  },
  /** Creates a commitment. */
  async createCommitment(_c: Commitment): Promise<Commitment> {
    return unavailable("Commitment creation");
  },
  /** Updates a commitment. */
  async updateCommitment(_c: Commitment): Promise<void> {
    return unavailable("Commitment update");
  },
  /** Deletes a commitment. */
  async deleteCommitment(_id?: string): Promise<void> {
    return unavailable("Commitment deletion");
  },
  /** Processes payment and subscription. */
  async subscribe(_request: SubscribeRequest): Promise<UserProfile> {
    return unavailable("Payment and subscription");
  },
  /** Sends a support request. */
  async submitSupportRequest(_request: SupportRequest): Promise<void> {
    return unavailable("Customer support");
  },
  /** Uploads a file and returns its reference. */
  async uploadAttachment(_file: File): Promise<string> {
    return unavailable("Attachment upload");
  },
  /** Saves reminder preferences. */
  async saveReminderSettings(_s: ReminderSettings): Promise<void> {
    return unavailable("Reminder settings");
  },
  /** Place search. Returns nothing until connected. */
  async searchPlaces(_query: string): Promise<string[]> {
    return [];
  },
  /** Current location. Returns nothing until connected. */
  async currentLocation(): Promise<string | null> {
    return null;
  },
};
