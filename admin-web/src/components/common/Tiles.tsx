/**
 * Component: Tiles
 * Grid of metric cards.
 */

import type { Tile } from "../../types/common.types";
import { Icon } from "./Icon";

/** Grid of metric cards. */
export const Tiles = ({ items }: { items: Tile[] }) => (
  <div className="stats">
    {items.map(([title, value, icon, tone, note]) => (
      <div className={`card stat ${tone}`} key={title}>
        <i>
          <Icon name={icon} />
        </i>
        <div>
          <small>{title}</small>
          <b>{value}</b>
          {note && <em>{note}</em>}
        </div>
      </div>
    ))}
  </div>
);
