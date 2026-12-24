/**
 * Service: Users API
 * Placeholder until connected to the backend.
 */

import type { User } from "../../types/user.types";

let usersStore: User[] = [];
/** Users requests. */
export const userApi = {
  /** GET /users. */
  async list(): Promise<User[]> {
    return [...usersStore];
  },
  /** POST /users (new) or PUT /users/:id (existing). Also used to disable and renew. */
  async save(user: User): Promise<void> {
    const exists = usersStore.some((u) => u.id === user.id);
    usersStore = exists
      ? usersStore.map((u) => (u.id === user.id ? user : u))
      : [user, ...usersStore];
  },
};
