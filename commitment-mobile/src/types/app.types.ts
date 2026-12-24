/**
 * File: Types
 * Data shapes of the app.
 */



/** Commitment type. */
export type CType = "task" | "online" | "inPerson";
/** Signed-in user. */
export interface UserProfile {
  username?: string;
  id?: string;
  name: string;
  email: string;
  mobile: string;
  subscriptionPlan: string;
  subscriptionActive: boolean;
}
/** One commitment. */
export interface Commitment {
  id?: string;
  type: CType;
  title: string;
  remarks: string;
  reminder: string;
  reminderMethod: string;
  reminderTiming: string;
  repeat: string;
  customRepeatDates: string[];
  date?: string;
  time?: string;
  meetingLink?: string;
  meetingPerson?: string;
  myLocation?: string;
  location?: string;
  rescheduleReason: string;
  reachedAt?: string;
  personAvailable?: boolean;
  importantNotes: string;
  /** IANA time zone of the user, for example Asia/Kolkata. */
  timeZone?: string;
}
/** Data for creating an account. */
export interface RegisterRequest {
  name: string;
  email: string;
  mobile: string;
  username: string;
  password: string;
}
/** Data for a support request. */
export interface SupportRequest {
  username: string;
  contact: string;
  remarks: string;
  attachmentName?: string;
}
/** Data for a subscription. */
export interface SubscribeRequest {
  user: UserProfile;
  plan: "Monthly" | "Yearly";
  paymentMethod: string;
}
/** Reminder preferences. */
export interface ReminderSettings {
  notificationTone: string;
}
/** One dropdown option. */
export type Option = string | { value: string; label: string };
/** Details collected during signup. */
export interface SignupDraft {
  name: string;
  mobile: string;
  email: string;
}
/** Permission names. */
export type PermKey = "notification" | "location" | "battery";
/** Native bridge shape. */
export interface CapacitorBridge {
  isNativePlatform?: () => boolean;
  nativePromise?: (
    plugin: string,
    method: string,
    options: object,
  ) => Promise<Record<string, unknown>>;
}
/** Sections of the profile page. */
export type ProfileSection = "menu" | "info" | "support" | "settings";
