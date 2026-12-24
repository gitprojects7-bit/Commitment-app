/**
 * Component: Dialog
 * Base popup dialog.
 */

import { type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Base popup dialog. */
export const Dialog = ({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions: ReactNode;
}) =>
  createPortal(
    <div className="overlay">
      <div className="dialog" role="dialog" aria-label={title}>
        <h3>{title}</h3>
        {children}
        <div className="actions">{actions}</div>
      </div>
    </div>,
    document.body,
  );
