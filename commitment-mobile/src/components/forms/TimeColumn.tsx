/**
 * Component: TimeColumn
 * Scrollable column of the time picker.
 */

import { useEffect, useRef } from "react";

/** Scrollable column of the time picker. */
export function TimeColumn({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    const el = box?.querySelector<HTMLElement>(".on");
    if (box && el)
      box.scrollTop = el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
  }, []);
  return (
    <div className="tcol">
      <small>{label}</small>
      <div ref={ref}>
        {options.map((o) => (
          <button
            type="button"
            key={o}
            className={o === value ? "on" : ""}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
