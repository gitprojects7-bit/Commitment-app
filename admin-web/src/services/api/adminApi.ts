/**
 * Service: Admin accounts API
 * Placeholder until connected to the backend.
 */

import type { Admin } from "../../types/admin.types";

let adminsStore: Admin[] = [];
/** Admin accounts requests. */
export const adminApi = {
  /** GET /admins. Returns all admins. */
  async list(): Promise<Admin[]> {
    return [...adminsStore];
  },
  /** PUT /admins. Saves the whole admin list. */
  async saveAll(next: Admin[]): Promise<void> {
    adminsStore = next;
  },
};
