/**
 * Page: FollowUps
 * Follow-up commitments counted and filtered by status.
 */

import { useState } from "react";
import { Chips } from "../../components/common/Chips";
import { Tiles } from "../../components/common/Tiles";
import { Table } from "../../components/tables/Table";
import { OPTIONS } from "../../constants/options";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { useLoad } from "../../hooks/useLoad";
import { followUpApi } from "../../services/api/followUpApi";

/** Shows the follow-up list. */
export function FollowUps() {
  const { data } = useLoad(followUpApi.list);
  const [filter, setFilter] = useState("Due Today");

  /** Returns the follow-ups that match a status. */
  function byStatus(status: string) {
    return (data ?? []).filter((item) => {
      if (status === "All") return true;
      if (status === "Open") return item.status !== "Completed";
      return item.status === status;
    });
  }

  return (
    <>
      <Tiles
        items={[
          ["Open", byStatus("Open").length, "pending_actions", "blue"],
          ["Due Today", byStatus("Due Today").length, "today", "orange"],
          ["Overdue", byStatus("Overdue").length, "warning_amber", "red"],
          ["Completed", byStatus("Completed").length, "task_alt", "green"],
        ]}
      />
      <Chips options={OPTIONS.followUp} active={[filter]} onPick={setFilter} />
      <h3>{filter === "All" ? "All follow-ups" : filter}</h3>
      <Table
        head={TABLE_HEADS.followUps}
        rows={byStatus(filter).map((item) => [
          item.title,
          item.user,
          item.commitment,
          item.due,
        ])}
        empty="No follow-up details for this selection"
      />
    </>
  );
}
