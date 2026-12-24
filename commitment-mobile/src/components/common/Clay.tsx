/**
 * Component: Clay
 * Card container with the app's soft style.
 */

import { type CSSProperties, type ReactNode } from "react";

/** Card container with the app's soft style. */
export function Clay({
  r = 30,
  a,
  b,
  className = "",
  children,
  onClick,
}: {
  r?: number;
  a?: string;
  b?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <div
      className={`clay ${className}`}
      onClick={onClick}
      style={{ "--r": `${r}px`, "--a": a, "--b": b } as CSSProperties}
    >
      {children}
    </div>
  );
}
