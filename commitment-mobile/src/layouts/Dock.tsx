/**
 * Layout: Dock
 * Bottom navigation bar.
 */

import { useApp } from "../context/AppContext";
import { TABS } from "../constants/index";
import { Icon } from "../components/common/Icon";

/** Bottom navigation buttons. */
export function Dock() {
  const { nav, tab, setTab } = useApp();
  return (
    <nav className="clay dock">
      {TABS.map(([icon, label], i) => (
        <button
          key={label}
          className={tab === i ? "on" : ""}
          aria-current={tab === i ? "page" : undefined}
          onClick={() => {
            nav.root();
            setTab(i);
          }}
        >
          <Icon n={icon} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
