/**
 * Component: Field
 * Label wrapper for form inputs.
 */

import { type ReactNode } from "react";

/** Label wrapper for form inputs. */
export const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="fld">
    <div className="lbl">{label}</div>
    {children}
  </div>
);
