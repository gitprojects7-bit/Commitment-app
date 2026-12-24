/**
 * Types: User
 * Data shapes for user.
 */

/** Possible user statuses. */
export type Status = "Active" | "Expiring Soon" | "Expired";


/** One application user. */
export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  business: string;
  address?: string;
  plan: "Trial" | "Premium";
  cycle: string;
  commitments: number;
  status: Status;
  activeDate: string;
  renewalDate: string;
}


/** State of the user dialog. */
export interface UserDialog {
  type: "view" | "edit" | "add";
  user: User;
}
