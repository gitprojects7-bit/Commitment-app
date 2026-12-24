/**
 * Layout: Main
 * Swipeable main tabs.
 */

import { useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { TABS } from "../constants/index";
import { Dashboard } from "../pages/Dashboard/Dashboard";
import { SavedList } from "../pages/Commitments/SavedList";
import { UserDetails } from "../pages/Profile/UserDetails";

/** Shows the tab pages. */
export function Main({ popups, created }: { popups?: boolean; created?: boolean }) {
  const { tab, setTab } = useApp();
  const [drag, setDrag] = useState<number | null>(null);
  const t = useRef<{ x: number; y: number; axis: "" | "x" | "y" } | null>(null);
  /** Finishes a swipe and changes tab if needed. */
  const end = (commit: boolean, width: number) => {
    const d = drag ?? 0;
    if (commit && Math.abs(d) > width * 0.2)
      setTab(Math.max(0, Math.min(TABS.length - 1, tab + (d < 0 ? 1 : -1))));
    t.current = null;
    setDrag(null);
  };
  const pages = [
    <Dashboard popups={popups} created={created} />,
    <SavedList type="task" />,
    <SavedList type="online" />,
    <SavedList type="inPerson" />,
    <UserDetails />,
  ];
  return (
    <div
      className="pager"
      onTouchStart={(e) => {
        if (e.touches.length !== 1) return;
        if (!e.currentTarget.contains(e.target as Node)) return;
        if ((e.target as Element).closest("input, textarea")) return;
        t.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: "" };
      }}
      onTouchMove={(e) => {
        const s = t.current;
        if (!s) return;
        const dx = e.touches[0].clientX - s.x;
        const dy = e.touches[0].clientY - s.y;
        if (!s.axis) {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          s.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
        }
        if (s.axis !== "x") return;
        const edge = (tab === 0 && dx > 0) || (tab === TABS.length - 1 && dx < 0);
        setDrag(edge ? dx * 0.2 : dx);
      }}
      onTouchEnd={(e) => end(true, e.currentTarget.clientWidth)}
      onTouchCancel={(e) => end(false, e.currentTarget.clientWidth)}
    >
      <div
        className={`track ${drag === null ? "" : "dragging"}`}
        style={{ transform: `translateX(calc(${-tab * 100}% + ${drag ?? 0}px))` }}
      >
        {pages.map((page, i) => (
          <div className="page" key={i} inert={i !== tab}>
            {page}
          </div>
        ))}
      </div>
    </div>
  );
}
