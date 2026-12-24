/**
 * Component: FilterSelect
 * Dropdown filter that starts with an "All" entry.
 */

import { Select } from "./Select";

/** Dropdown filter that starts with an "All" entry. */
export function FilterSelect({
  value,
  options,
  all,
  onChange,
}: {
  value: string;
  options: string[];
  all: string;
  onChange: (value: string) => void;
}) {
  return (
    <Select
      value={value}
      options={["All", ...options]}
      labels={{ All: all }}
      onChange={onChange}
    />
  );
}
