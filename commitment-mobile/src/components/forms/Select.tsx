/**
 * Component: Select
 * In-page dropdown; supports multiple selection.
 */

import { useEffect, useRef, useState } from "react";
import type { Option } from "../../types/app.types";
import { Icon } from "../common/Icon";

/** In-page dropdown; multiple values are joined by ", ". */
export function Select({
  label,
  value,
  options,
  onChange,
  placeholder = "Select",
  multiple = false,
  className = "",
}: {
  label: string;
  value: string;
  options: Option[];
  onChange: (v: string) => void;
  placeholder?: string;
  multiple?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  const opts = options.map((o) =>
    typeof o === "string" ? { value: o, label: o } : o,
  );
  const chosen = multiple ? (value ? value.split(", ") : []) : [value];
  const shown = opts
    .filter((o) => chosen.includes(o.value))
    .map((o) => o.label)
    .join(", ");
  /** Handles the selection of an option. */
  const choose = (v: string) => {
    if (!multiple) {
      setOpen(false);
      return onChange(v);
    }
    const next = chosen.includes(v)
      ? chosen.filter((x) => x !== v)
      : [...chosen, v];
    if (next.length)
      onChange(
        opts
          .filter((o) => next.includes(o.value))
          .map((o) => o.value)
          .join(", "),
      );
  };
  return (
    <div ref={ref} className={`sel ${open ? "open" : ""} ${className}`}>
      <button
        type="button"
        className="in sel-btn"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className={shown ? "" : "ph"}>{shown || placeholder}</span>
        <Icon n="expand_more" />
      </button>
      {open && (
        <div className="sel-menu" role="listbox" aria-multiselectable={multiple}>
          {opts.map((o) => {
            const on = chosen.includes(o.value);
            return (
              <button
                type="button"
                role="option"
                aria-selected={on}
                key={o.value}
                className={on ? "on" : ""}
                onClick={() => choose(o.value)}
              >
                {multiple && (
                  <span className="box">{on && <Icon n="check" />}</span>
                )}
                <span className="txt">{o.label}</span>
                {!multiple && on && <Icon n="check" />}
              </button>
            );
          })}
          {multiple && (
            <button type="button" className="sel-done" onClick={() => setOpen(false)}>
              DONE
            </button>
          )}
        </div>
      )}
    </div>
  );
}
