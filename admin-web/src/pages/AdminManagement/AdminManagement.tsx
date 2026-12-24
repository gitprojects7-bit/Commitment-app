/**
 * Page: AdminManagement
 * Role permissions and administrator accounts.
 */

import { useState, type FormEvent } from "react";
import { Dropdown } from "../../components/common/Dropdown";
import { Icon } from "../../components/common/Icon";
import { Select } from "../../components/common/Select";
import { Modal } from "../../components/modals/Modal";
import { Table } from "../../components/tables/Table";
import { OPTIONS } from "../../constants/options";
import { ROLE_PERMISSIONS, TABLE_HEADS } from "../../constants/tableHeads";
import { EMAIL_PATTERN } from "../../constants/validation";
import { useLoad } from "../../hooks/useLoad";
import { adminApi } from "../../services/api/adminApi";
import type { Admin } from "../../types/admin.types";
import { matches, toItems } from "../../utils/search";

/** Shows permissions and the admin list. */
export function AdminManagement() {
  const { data, reload } = useLoad(adminApi.list);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<Admin | null>(null);
  const [removing, setRemoving] = useState<Admin | null>(null);
  const [error, setError] = useState("");

  const all = data ?? [];
  const rows = all.filter((admin) =>
    matches(query, admin.name, admin.email, admin.role),
  );

  /** Saves the admin list and reloads it. */
  async function commit(next: Admin[]) {
    await adminApi.saveAll(next);
    await reload();
    setDraft(null);
    setRemoving(null);
  }

  /** Opens an empty form for a new admin. */
  function openAddDialog() {
    setError("");
    setDraft({
      id: crypto.randomUUID(),
      name: "",
      email: "",
      role: OPTIONS.adminRole[0],
      lastLogin: "Never",
      active: true,
    });
  }

  /** Runs the selected row action on an admin. */
  function handleAction(admin: Admin, action: string) {
    setError("");
    if (action === "Edit admin") {
      setDraft(admin);
    } else if (action === "Remove admin") {
      setRemoving(admin);
    } else {
      const toggled = all.map((item) =>
        item.id === admin.id ? { ...admin, active: !admin.active } : item,
      );
      void commit(toggled);
    }
  }

  /** Validates and saves the admin form. */
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!draft) return;
    if (!draft.name.trim() || !EMAIL_PATTERN.test(draft.email.trim())) {
      setError("Enter a name and a valid email address.");
      return;
    }
    const exists = all.some((admin) => admin.id === draft.id);
    const next = exists
      ? all.map((admin) => (admin.id === draft.id ? draft : admin))
      : [...all, draft];
    void commit(next);
  }

  return (
    <>
      <div className="card filters">
        <input
          placeholder="Search admin..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn" onClick={openAddDialog}>
          + Add Admin
        </button>
      </div>
      <Table
        grow
        head={TABLE_HEADS.admins}
        empty="No administrators found."
        rows={rows.map((admin) => [
          admin.name,
          admin.email,
          admin.role,
          admin.lastLogin,
          admin.active ? "Active" : "Inactive",
          <Dropdown
            className="icon-btn"
            label="Admin actions"
            items={toItems([
              "Edit admin",
              admin.active ? "Deactivate" : "Activate",
              "Remove admin",
            ])}
            onSelect={(action) => handleAction(admin, action)}
          >
            <Icon name="more" />
          </Dropdown>,
        ])}
      />
      <h3>Role Permissions</h3>
      <Table
        fit
        head={TABLE_HEADS.permissions}
        rows={ROLE_PERMISSIONS}
        empty=""
      />
      {draft && (
        <Modal
          title={
            all.some((admin) => admin.id === draft.id)
              ? "Edit Admin"
              : "Add Admin"
          }
          onClose={() => setDraft(null)}
        >
          <form onSubmit={handleSubmit} noValidate>
            <label className="field">
              Admin name
              <input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </label>
            <label className="field">
              Email
              <input
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              />
            </label>
            <div className="field">
              Role
              <Select
                value={draft.role}
                options={OPTIONS.adminRole}
                onChange={(role) => setDraft({ ...draft, role })}
              />
            </div>
            {error && <p className="message">{error}</p>}
            <button className="btn full">Save</button>
          </form>
        </Modal>
      )}
      {removing && (
        <Modal title="Remove administrator?" onClose={() => setRemoving(null)}>
          <p>Remove {removing.name} from the admin list?</p>
          <button
            className="btn full"
            onClick={() =>
              void commit(all.filter((admin) => admin.id !== removing.id))
            }
          >
            Remove
          </button>
        </Modal>
      )}
    </>
  );
}
