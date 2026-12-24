/**
 * Component: Detail
 * One labelled row of information.
 */

import { Icon } from "./Icon";

/** One labelled row of information. */
export const Detail = ({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) => (
  <div className="detail">
    <Icon n={icon} />
    <div>
      <b>{label}</b>
      <span>{value}</span>
    </div>
  </div>
);
