/**
 * Component: PlaceField
 * Input for choosing a place.
 */

import { Field } from "./Field";
import { Icon } from "../common/Icon";

/** Input for choosing a place. */
export function PlaceField({
  label,
  value,
  onPick,
}: {
  label: string;
  value: string;
  onPick: () => void;
}) {
  return (
    <Field label={label}>
      <button type="button" className="in pick left" onClick={onPick}>
        <Icon n="location_on" />
        <span className={value ? "" : "ph"}>{value || "Choose location"}</span>
        <Icon n="my_location" />
      </button>
    </Field>
  );
}
