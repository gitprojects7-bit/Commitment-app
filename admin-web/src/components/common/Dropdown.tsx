/**
 * Component: Dropdown
 * Click-to-open menu, rendered on the page body so it is never clipped.
 */

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Click-to-open menu, rendered on the page body so it is never clipped. */
export function Dropdown({
  items,
  value,
  onSelect,
  children,
  className = "select",
  label,
}: {
  items: string[][];
  value?: string;
  onSelect: (v: string) => void;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const [box, setBox] = useState<DOMRect | null>(null);
  useEffect(() => {
    if (!box) return;
    const outside = (e: Event) => {
      if (
        !(e.target as Element).closest?.(
          ".dropdown-menu, [aria-expanded='true']",
        )
      )
        setBox(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBox(null);
    };
    const reset = () => setBox(null);
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("scroll", outside, true);
    window.addEventListener("resize", reset);
    return () => {
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", outside, true);
      window.removeEventListener("resize", reset);
    };
  }, [box]);
  const width = Math.max(box?.width ?? 0, 180);
  const up = box
    ? box.bottom + items.length * 40 + 20 > window.innerHeight
    : false;
  return (
    <>
      <button
        type="button"
        className={className}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={Boolean(box)}
        onClick={(e) => {
          e.stopPropagation();
          setBox(box ? null : e.currentTarget.getBoundingClientRect());
        }}
      >
        {children}
      </button>
      {box &&
        createPortal(
          <div
            className="dropdown-menu"
            role="menu"
            style={{
              width,
              left: Math.max(
                8,
                Math.min(box.left, window.innerWidth - width - 8),
              ),
              ...(up
                ? { bottom: window.innerHeight - box.top + 6 }
                : { top: box.bottom + 6 }),
            }}
          >
            {items.map(([key, text]) => (
              <button
                type="button"
                role="menuitem"
                key={key}
                className={key === value ? "on" : ""}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(key);
                  setBox(null);
                }}
              >
                {text}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
