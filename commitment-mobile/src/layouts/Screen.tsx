/**
 * Layout: Screen
 * Common page frame with header and back button.
 */

import { type ReactNode } from "react";
import { useApp } from "../context/AppContext";
import { Icon } from "../components/common/Icon";

/** Wraps page content. */
export function Screen({
  title,
  back = false,
  center,
  children,
}: {
  title?: string;
  back?: boolean;
  center?: boolean;
  children: ReactNode;
}) {
  const { nav } = useApp();
  /** Back button. */
  const backBtn = (
    <button className="ib" aria-label="Back" onClick={() => nav.pop()}>
      <Icon n="arrow_back" />
    </button>
  );
  return (
    <div className="screen">
      <i className="blob b1" />
      <i className="blob b2" />
      {title !== undefined ? (
        <header className="appbar">
          {back && backBtn}
          <h2>{title}</h2>
        </header>
      ) : (
        back && <div className="float">{backBtn}</div>
      )}
      <main className={center ? "center" : ""}>{children}</main>
    </div>
  );
}
