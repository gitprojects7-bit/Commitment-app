/**
 * Types: Admin
 * Data shapes for admin.
 */

/** One administrator account. */
export interface Admin {
  id: string;
  name: string;
  email: string;
  role: string;
  lastLogin: string;
  active: boolean;
}
