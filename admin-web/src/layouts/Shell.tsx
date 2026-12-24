/**
 * Layout: Shell
 * Sidebar, header, back history and profile menu around every page.
 */

import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Dropdown } from "../components/common/Dropdown";
import { Icon } from "../components/common/Icon";
import { Modal } from "../components/modals/Modal";
import { ADMIN } from "../constants/admin";
import { NAV, PAGE_FOR_PATH, PATHS, TITLES } from "../constants/navigation";
import { PAGES } from "../pages/pageRegistry";
import { settingsApi } from "../services/api/settingsApi";
import type { Settings } from "../types/settings.types";

/** Renders the navigation and the currently selected page. */
export function Shell({ onLogout }: { onLogout: () => void }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [dialog, setDialog] = useState<"profile" | "settings" | null>(null);
  const [settings, setSettings] = useState<Settings | null>(null);
  const page = PAGE_FOR_PATH[pathname];
  const canGoBack = (window.history.state?.idx ?? 0) > 0;

  useEffect(() => {
    if (page) document.title = `${TITLES[page][0]} | Commitment App Admin`;
  }, [page]);

  if (!page) return <Navigate to={PATHS.Dashboard} replace />;
  const View = PAGES[page];

  /** Opens the Profile or Settings dialog. */
  async function open(next: "profile" | "settings") {
    if (next === "settings") setSettings(await settingsApi.get());
    setDialog(next);
  }

  return (
    <div className="shell">
      <aside>
        <div className="brand small">
          <span className="logo">
            <Icon name="check_circle" />
          </span>
          COMMITMENT APP
        </div>
        <nav>
          {NAV.map(([title, icon]) => (
            <button
              key={title}
              className={page === title ? "selected" : ""}
              onClick={() => page !== title && navigate(PATHS[title])}
            >
              <Icon name={icon} />
              {title}
            </button>
          ))}
        </nav>
      </aside>
      <main>
        <header className="page-header">
          <button
            type="button"
            className="icon-btn"
            aria-label="Back"
            disabled={!canGoBack}
            onClick={() => navigate(-1)}
          >
            <Icon name="arrow_back" />
          </button>
          <div className="titles">
            <h1>{TITLES[page][0]}</h1>
            <p className="muted">{TITLES[page][1]}</p>
          </div>
          <Dropdown
            className="pill"
            label="Profile"
            items={[
              ["profile", "My Profile"],
              ["settings", "Settings"],
              ["logout", "Logout"],
            ]}
            onSelect={(v) => {
              if (v === "logout") onLogout();
              else void open(v as "profile" | "settings");
            }}
          >
            <Icon name="person" />
            {ADMIN.name}
            <Icon name="keyboard_arrow_down" />
          </Dropdown>
        </header>
        <div className="page" key={page}>
          <View />
        </div>
      </main>
      {dialog === "profile" && (
        <Modal title="My Profile" onClose={() => setDialog(null)}>
          <dl>
            {Object.entries(ADMIN).map(([k, v]) => (
              <div key={k}>
                <dt className="capital">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Modal>
      )}
      {dialog === "settings" && settings && (
        <Modal title="Settings" onClose={() => setDialog(null)}>
          {(Object.keys(settings) as (keyof Settings)[]).map((k) => (
            <label className="toggle" key={k}>
              {k}
              <input
                type="checkbox"
                checked={settings[k]}
                onChange={(e) =>
                  setSettings({ ...settings, [k]: e.target.checked })
                }
              />
            </label>
          ))}
          <button
            className="btn full"
            onClick={async () => {
              await settingsApi.save(settings);
              setDialog(null);
            }}
          >
            Save
          </button>
        </Modal>
      )}
    </div>
  );
}
