/**
 * Page: Subscription
 * Plans, renewals, payment metrics and bulk notification.
 */

import { useState } from "react";
import { Chips } from "../../components/common/Chips";
import { FilterSelect } from "../../components/common/FilterSelect";
import { Tiles } from "../../components/common/Tiles";
import { Modal } from "../../components/modals/Modal";
import { Table } from "../../components/tables/Table";
import { METRICS } from "../../constants/metrics";
import { OPTIONS } from "../../constants/options";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { useLoad } from "../../hooks/useLoad";
import { notificationApi } from "../../services/api/notificationApi";
import { subscriptionApi } from "../../services/api/subscriptionApi";
import { userApi } from "../../services/api/userApi";
import type { Tile } from "../../types/common.types";
import type { User } from "../../types/user.types";
import { formatDate } from "../../utils/format";
import { metricTiles } from "../../utils/metrics";
import { downloadPdf } from "../../utils/pdf";
import { matches } from "../../utils/search";

/** Shows subscription details of users. */
export function Subscription() {
  const { data, reload } = useLoad(userApi.list);
  const stats = useLoad(subscriptionApi.getStats);
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("All");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState<User | null>(null);
  const [draft, setDraft] = useState<{
    title: string;
    message: string;
    channel: string;
  } | null>(null);
  const [notice, setNotice] = useState("");

  const all = data ?? [];
  const rows = all.filter((user) => {
    const matchesSearch = matches(query, user.name, user.email);
    const matchesPlan = plan === "All" || user.plan === plan;
    const matchesStatus = status === "All" || user.status === status;
    return matchesSearch && matchesPlan && matchesStatus;
  });
  const tableRows = rows.map((user) => [
    user.name,
    user.plan,
    user.plan === "Trial" ? "-" : user.cycle,
    user.activeDate,
    user.renewalDate,
    user.status,
  ]);

  /** Counts users on a billing cycle. */
  function countCycle(cycle: string) {
    return all.filter((user) => user.cycle === cycle).length;
  }

  const planTiles: Tile[] = [
    [
      "Trial Users",
      all.filter((user) => user.plan === "Trial").length,
      "hourglass_bottom",
      "blue",
      "14-day access",
    ],
    [
      "Premium Users",
      all.filter((user) => user.plan === "Premium").length,
      "check_circle",
      "green",
      `Weekly ${countCycle("Weekly")} · Monthly ${countCycle("Monthly")} · Yearly ${countCycle("Yearly")}`,
    ],
  ];

  /** Opens the notification form. */
  function openCompose() {
    const expiring = status === "Expiring Soon";
    setNotice("");
    setDraft({
      title: expiring ? "Your plan is expiring soon" : "Subscription update",
      message: expiring
        ? "Your plan is expiring soon. Please subscribe to continue enjoying all features."
        : "Please review your subscription details and plan renewal date.",
      channel: "In-app",
    });
  }

  /** Sends the notification to the chosen users. */
  async function sendNotification() {
    if (!draft?.title.trim() || !draft.message.trim()) {
      setNotice("Enter both a title and a message.");
      return;
    }
    await notificationApi.send(
      rows.map((user) => user.email),
      draft.title.trim(),
      draft.message.trim(),
      draft.channel,
    );
    setNotice(
      `Notification submitted for ${rows.length} user(s) via ${draft.channel}.`,
    );
    setDraft(null);
  }

  /** Updates a user's renewal date. */
  async function changeRenewalDate(value: string) {
    if (!selected || !value) return;
    const updated = {
      ...selected,
      renewalDate: formatDate(new Date(`${value}T00:00`)),
    };
    await userApi.save(updated);
    await reload();
    setSelected(updated);
  }

  /** Downloads the subscription list as PDF. */
  function exportPdf() {
    downloadPdf(
      "Subscriptions",
      TABLE_HEADS.subscription,
      tableRows,
      "subscriptions.pdf",
    );
  }

  return (
    <>
      <Tiles
        items={[
          ...planTiles,
          ...metricTiles(METRICS.subscriptionPayments, stats.data),
        ]}
      />
      <div className="card filters">
        <input
          placeholder="Search user..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <FilterSelect
          value={plan}
          options={OPTIONS.plan}
          all="All plans"
          onChange={setPlan}
        />
        <FilterSelect
          value={status}
          options={OPTIONS.userStatus}
          all="All statuses"
          onChange={setStatus}
        />
        <button className="btn plain" onClick={exportPdf}>
          Export PDF
        </button>
      </div>
      <div className="bar">
        <span className="muted">Users selected: {rows.length}</span>
        <button
          className="btn plain"
          disabled={!rows.length}
          onClick={openCompose}
        >
          Compose Notification
        </button>
      </div>
      {notice && (
        <p className="message" role="status">
          {notice}
        </p>
      )}
      <Table
        head={TABLE_HEADS.subscription}
        rows={tableRows}
        empty="No matching subscriptions found"
        onRow={(index) => setSelected(rows[index])}
      />
      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(null)}>
          <p className="muted">{selected.email}</p>
          <dl>
            {[
              ["Plan", selected.plan],
              ["Plan type", selected.plan === "Trial" ? "-" : selected.cycle],
              ["Status", selected.status],
              ["Plan active date", selected.activeDate],
              ["Plan renewal date", selected.renewalDate],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <label className="field">
            Edit renewal date
            <input
              type="date"
              onChange={(e) => void changeRenewalDate(e.target.value)}
            />
          </label>
        </Modal>
      )}
      {draft && (
        <Modal title="Compose user notification" onClose={() => setDraft(null)}>
          <p>
            <b>Users selected: {rows.length}</b>
          </p>
          <p className="muted">
            Status: {status === "All" ? "All statuses" : status} · Plan:{" "}
            {plan === "All" ? "All plans" : plan}
          </p>
          <label className="field">
            Title
            <input
              maxLength={80}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </label>
          <label className="field">
            Message
            <textarea
              rows={4}
              maxLength={300}
              value={draft.message}
              onChange={(e) => setDraft({ ...draft, message: e.target.value })}
            />
          </label>
          <p>Message type</p>
          <Chips
            options={OPTIONS.channel}
            active={[draft.channel]}
            onPick={(channel) => setDraft({ ...draft, channel })}
          />
          {notice && <p className="message">{notice}</p>}
          <button className="btn full" onClick={sendNotification}>
            Send
          </button>
        </Modal>
      )}
    </>
  );
}
