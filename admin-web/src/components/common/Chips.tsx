/**
 * Component: Chips
 * Row of selectable chips.
 */

/** Row of selectable chips. */
export const Chips = ({
  options,
  active,
  onPick,
}: {
  options: string[];
  active: string[];
  onPick: (v: string) => void;
}) => (
  <div className="chips">
    {options.map((o) => (
      <button
        type="button"
        key={o}
        className={active.includes(o) ? "on" : ""}
        onClick={() => onPick(o)}
      >
        {o}
      </button>
    ))}
  </div>
);
