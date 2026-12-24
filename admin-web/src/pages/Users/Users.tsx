/**
 * Page: Users
 * Search, filter, add, edit, disable and export users.
 */

import { useState, type FormEvent } from "react";
import { Dropdown } from "../../components/common/Dropdown";
import { FilterSelect } from "../../components/common/FilterSelect";
import { Icon } from "../../components/common/Icon";
import { Modal } from "../../components/modals/Modal";
import { OPTIONS } from "../../constants/options";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { LoadError } from "../../components/common/LoadError";
import { useLoad } from "../../hooks/useLoad";
import { userApi } from "../../services/api/userApi";
import type { User, UserDialog } from "../../types/user.types";
import { formatDate } from "../../utils/format";
import { downloadPdf } from "../../utils/pdf";
import { matches, toItems } from "../../utils/search";

/** Shows and manages the user list. */
export function Users() {
  const { data, error, reload } = useLoad(userApi.list);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [plan, setPlan] = useState("All");
  const [dialog, setDialog] = useState<UserDialog | null>(null);
  const [message, setMessage] = useState("");

  if (error) return <LoadError onRetry={() => void reload()} />;
  if (!data) return <span className="spinner" />;

  const rows = data.filter((user) => {
    const matchesSearch = matches(
      query,
      user.name,
      user.email,
      user.username,
      user.business,
    );
    const matchesStatus = status === "All" || user.status === status;
    const matchesPlan = plan === "All" || user.plan === plan;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  /** Opens an empty form for a new user. */
  function openAddDialog() {
    const today = new Date();
    const trialEnd = new Date(today);
    trialEnd.setDate(trialEnd.getDate() + 14);
    setMessage("");
    setDialog({
      type: "add",
      user: {
        id: crypto.randomUUID(),
        name: "",
        username: "",
        email: "",
        phone: "",
        business: "",
        plan: "Trial",
        cycle: "—",
        commitments: 0,
        status: "Active",
        activeDate: formatDate(today),
        renewalDate: formatDate(trialEnd),
      },
    });
  }

  /** Saves a user and reloads the list. */
  async function saveUser(user: User) {
    await userApi.save(user);
    await reload();
    setDialog(null);
  }

  /** Runs View, Edit or Disable on a user. */
  function handleAction(user: User, action: string) {
    setMessage("");
    if (action === "Disable User") {
      void saveUser({ ...user, status: "Expired" });
      return;
    }
    setDialog({ type: action === "Edit User" ? "edit" : "view", user });
  }

  /** Validates and saves the user form. */
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!dialog) return;
    const user = dialog.user;
    const isAdd = dialog.type === "add";

    if (!user.name.trim() || !user.username.trim() || !user.email.includes("@")) {
      setMessage("Enter name, username and a valid email");
      return;
    }
    if (isAdd && !/^\d{10}$/.test(user.phone)) {
      setMessage("Phone number must be 10 digits");
      return;
    }
    void saveUser({
      ...user,
      phone: isAdd ? `+91 ${user.phone}` : user.phone,
      business: user.business.trim() || "—",
    });
  }

  /** Downloads the user list as PDF. */
  function exportPdf() {
    const exportRows = rows.map((user) => [
      user.name,
      user.email,
      user.commitments,
      user.plan,
      user.status,
      user.renewalDate,
    ]);
    downloadPdf("Users", TABLE_HEADS.usersExport, exportRows, "users.pdf");
  }

  /** Updates one field in the user form. */
  function updateUserField(field: keyof User, value: string) {
    if (!dialog) return;
    setDialog({ ...dialog, user: { ...dialog.user, [field]: value } });
  }

  const dialogTitle =
    dialog?.type === "view"
      ? dialog.user.name
      : dialog?.type === "edit"
        ? "Edit User"
        : "Add User";

  /** Input fields of the user form. */
  const formFields = (
    ["name", "username", "email", "phone", "business"] as const
  ).filter((field) => field !== "phone" || dialog?.type === "add");

  return (
    <>
      <div className="card filters">
        <input
          placeholder="Search users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <FilterSelect
          value={status}
          options={OPTIONS.userStatus}
          all="All Status"
          onChange={setStatus}
        />
        <FilterSelect
          value={plan}
          options={OPTIONS.plan}
          all="All Plans"
          onChange={setPlan}
        />
        <button className="btn" onClick={openAddDialog}>
          + Add User
        </button>
        <button className="btn plain" onClick={exportPdf}>
          Export PDF
        </button>
      </div>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              {TABLE_HEADS.users.map((heading, index) => (
                <th key={index}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((user) => (
              <tr key={user.id}>
                <td>
                  <b>{user.name}</b>
                  <small>{user.email}</small>
                </td>
                <td>{user.commitments}</td>
                <td>
                  <span className="chip">{user.plan}</span>
                </td>
                <td>{user.plan === "Trial" ? "-" : user.cycle}</td>
                <td>
                  <span className={`chip ${user.status.split(" ")[0]}`}>
                    {user.status}
                  </span>
                </td>
                <td>{user.renewalDate}</td>
                <td>
                  <Dropdown
                    className="icon-btn"
                    label={`Actions for ${user.name}`}
                    items={toItems(OPTIONS.userAction)}
                    onSelect={(action) => handleAction(user, action)}
                  >
                    <Icon name="more" />
                  </Dropdown>
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr className="empty">
                <td colSpan={TABLE_HEADS.users.length}>No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="muted right">
        Showing {rows.length} of {data.length}
      </p>
      {dialog && (
        <Modal title={dialogTitle} onClose={() => setDialog(null)}>
          {dialog.type === "view" ? (
            <dl>
              {(
                [
                  ["Business", dialog.user.business],
                  ["Commitments", dialog.user.commitments],
                  ["Username", dialog.user.username],
                  ["Email", dialog.user.email],
                  ["Phone Number", dialog.user.phone],
                  [
                    "Plan Type",
                    dialog.user.plan === "Trial" ? "-" : dialog.user.cycle,
                  ],
                  ["Plan Active Date", dialog.user.activeDate],
                  ["Plan Renewal Date", dialog.user.renewalDate],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {formFields.map((field) => (
                <label className="field capital" key={field}>
                  {field === "phone" ? "Phone Number (+91)" : field}
                  <input
                    value={dialog.user[field]}
                    maxLength={field === "phone" ? 10 : undefined}
                    onChange={(e) => updateUserField(field, e.target.value)}
                  />
                </label>
              ))}
              {message && (
                <p className="message" role="alert">
                  {message}
                </p>
              )}
              <button className="btn full">
                {dialog.type === "add" ? "Add User" : "Save"}
              </button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
