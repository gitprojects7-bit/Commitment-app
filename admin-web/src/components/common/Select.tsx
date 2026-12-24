/**
 * Component: Select
 * Simple selection dropdown.
 */

import { Dropdown } from "./Dropdown";
import { Icon } from "./Icon";

/** Simple selection dropdown. */
export const Select = ({
  value,
  options,
  onChange,
  labels = {},
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
  labels?: Record<string, string>;
}) => (
  <Dropdown
    items={options.map((o) => [o, labels[o] ?? o])}
    value={value}
    onSelect={onChange}
  >
    <span>{labels[value] ?? value}</span>
    <Icon name="keyboard_arrow_down" />
  </Dropdown>
);
