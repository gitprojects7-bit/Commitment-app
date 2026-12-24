/**
 * Page: SavedList
 * Saved commitments of one type.
 */

import type { CType } from "../../types/app.types";
import { useApp } from "../../context/AppContext";
import { Screen } from "../../layouts/Screen";
import { LABEL, ICON } from "../../constants/index";
import { Clay } from "../../components/common/Clay";
import { Icon } from "../../components/common/Icon";
import { Details } from "./Details";

/** Commitment list screen. */
export function SavedList({ type }: { type: CType }) {
  const { nav, items } = useApp();
  const rows = items.filter((c) => c.type === type).reverse();
  return (
    <Screen title={`Saved ${LABEL[type]} commitments`}>
      {rows.length === 0 ? (
        <p className="empty">No saved {LABEL[type]} commitments yet.</p>
      ) : (
        rows.map((c) => (
          <Clay key={c.id} r={26} className="saved">
            <span className="chip">
              <Icon n={ICON[type]} />
            </span>
            <div>
              <h3>{c.title}</h3>
              {c.remarks && <p className="muted clamp">{c.remarks}</p>}
              <button
                className="tb end"
                onClick={() => void nav.push(<Details id={c.id} />)}
              >
                VIEW
              </button>
            </div>
          </Clay>
        ))
      )}
    </Screen>
  );
}
