/**
 * Page: Configuration
 * Product-wide settings in tabs.
 */

import { useState, type ReactNode } from "react";
import { Chips } from "../../components/common/Chips";
import { Select } from "../../components/common/Select";
import { CONFIG_TITLES } from "../../constants/config";
import { OPTIONS } from "../../constants/options";
import { useLoad } from "../../hooks/useLoad";
import { configApi } from "../../services/api/configApi";
import type { Config } from "../../types/settings.types";

/** Shows and edits the configuration. */
export function Configuration() {
  const { data } = useLoad(configApi.get);
  const [edit, setEdit] = useState<Config>({});
  const [section, setSection] = useState("General");
  const [notice, setNotice] = useState("");

  if (!data) return <span className="spinner" />;

  const config: Config = { ...data, ...edit };
  const fileTypes = config.types as string[];

  /** Updates one setting on screen. */
  function setValue(key: string, value: Config[string]) {
    setEdit({ ...edit, [key]: value });
    setNotice("");
  }

  /** Allows or blocks an attachment file type. */
  function toggleFileType(type: string) {
    const next = fileTypes.includes(type)
      ? fileTypes.filter((item) => item !== type)
      : [...fileTypes, type];
    setValue("types", next);
  }

  /** Sends the configuration to the service. */
  async function save() {
    await configApi.save(config);
    setNotice("Settings saved.");
  }

  /** Renders a numeric input. */
  function numberField(label: string, key: string) {
    return (
      <label className="field">
        {label} (commitments)
        <input
          inputMode="numeric"
          value={String(config[key])}
          onChange={(e) => setValue(key, e.target.value.replace(/\D/g, ""))}
        />
      </label>
    );
  }

  /** Renders a dropdown setting. */
  function selectField(label: string, key: string, options: string[]) {
    return (
      <div className="field">
        {label}
        <Select
          value={String(config[key])}
          options={options}
          onChange={(value) => setValue(key, value)}
        />
      </div>
    );
  }

  /** Renders an on/off setting. */
  function toggleField(title: string, text: string, key: string) {
    return (
      <label className="toggle">
        <span>
          <b>{title}</b>
          <br />
          <small>{text}</small>
        </span>
        <input
          type="checkbox"
          checked={Boolean(config[key])}
          onChange={(e) => setValue(key, e.target.checked)}
        />
      </label>
    );
  }

  const trialField = selectField(
    "Trial duration",
    "trial",
    OPTIONS.trialDuration,
  );
  const sizeField = selectField(
    "Maximum attachment size",
    "maxFile",
    OPTIONS.attachmentSize,
  );
  const reminderChips = (
    <Chips
      options={OPTIONS.reminderLead}
      active={[String(config.lead)]}
      onPick={(value) => setValue("lead", value)}
    />
  );

  const panels: Record<string, ReactNode> = {
    General: (
      <>
        {numberField("Trial commitment limit", "trialLimit")}
        {trialField}
        {sizeField}
        <p className="field">Reminder Options</p>
        {reminderChips}
      </>
    ),
    Commitments: (
      <>
        {numberField("Maximum active commitments per user", "activeLimit")}
        {toggleField(
          "Allow users to edit commitments",
          "Users can update commitment details after creating them.",
          "edits",
        )}
        {toggleField(
          "Enable commitment tracking",
          "Allow users to create and track commitments.",
          "tracking",
        )}
      </>
    ),
    Reminders: (
      <>
        {toggleField(
          "Automatic reminders",
          "Send reminders before commitments are due.",
          "auto",
        )}
        <p className="field">Send reminders</p>
        {reminderChips}
      </>
    ),
    Notifications: (
      <>
        {toggleField(
          "Push notifications",
          "Send alerts to the mobile app.",
          "push",
        )}
        {toggleField(
          "Email notifications",
          "Send important updates by email.",
          "mail",
        )}
        {toggleField(
          "Delivery failure alerts",
          "Notify administrators when delivery fails.",
          "failure",
        )}
        {selectField("Quiet hours", "quiet", OPTIONS.quietHours)}
      </>
    ),
    "Trial & Billing": (
      <>
        {trialField}
        {selectField("Payment grace period", "grace", OPTIONS.graceDuration)}
        {toggleField(
          "Billing reminders",
          "Remind users about upcoming renewals and failed payments.",
          "billing",
        )}
      </>
    ),
    Files: (
      <>
        {sizeField}
        <p className="field">Allowed file types</p>
        <Chips
          options={OPTIONS.fileType}
          active={fileTypes}
          onPick={toggleFileType}
        />
        {toggleField(
          "Require an attachment",
          "Require users to attach a file to a commitment.",
          "attachment",
        )}
      </>
    ),
  };

  return (
    <div className="config">
      <div className="card">
        <h3>Configuration</h3>
        <Chips
          options={Object.keys(panels)}
          active={[section]}
          onPick={setSection}
        />
      </div>
      <div className="card">
        <h3>{CONFIG_TITLES[section]} Settings</h3>
        <p className="muted">
          {section === "General"
            ? "Product-wide defaults"
            : `Manage ${section} defaults for the product`}
        </p>
        {panels[section]}
        <button className="btn full" onClick={save}>
          Save Changes
        </button>
        {notice && <p role="status">{notice}</p>}
      </div>
    </div>
  );
}
