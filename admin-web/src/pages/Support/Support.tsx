/**
 * Page: Support
 * Ticket metrics and a searchable ticket list.
 */

import { useState } from "react";
import { FilterSelect } from "../../components/common/FilterSelect";
import { Tiles } from "../../components/common/Tiles";
import { Table } from "../../components/tables/Table";
import { METRICS } from "../../constants/metrics";
import { OPTIONS } from "../../constants/options";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { useLoad } from "../../hooks/useLoad";
import { supportApi } from "../../services/api/supportApi";
import { metricTiles } from "../../utils/metrics";
import { matches } from "../../utils/search";

/** Shows support statistics and tickets. */
export function Support() {
  const { data } = useLoad(supportApi.listTickets);
  const stats = useLoad(supportApi.getStats);
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("All");
  const [status, setStatus] = useState("All");

  const rows = (data ?? []).filter((ticket) => {
    const matchesSearch = matches(query, ticket.id, ticket.user, ticket.issue);
    const matchesPriority = priority === "All" || ticket.priority === priority;
    const matchesStatus = status === "All" || ticket.status === status;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  return (
    <>
      <Tiles items={metricTiles(METRICS.support, stats.data)} />
      <div className="card filters">
        <input
          placeholder="Search tickets..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <FilterSelect
          value={priority}
          options={OPTIONS.ticketPriority}
          all="All priorities"
          onChange={setPriority}
        />
        <FilterSelect
          value={status}
          options={OPTIONS.ticketStatus}
          all="All statuses"
          onChange={setStatus}
        />
      </div>
      <Table
        head={TABLE_HEADS.tickets}
        rows={rows.map((ticket) => [
          `#${ticket.id}`,
          ticket.user,
          ticket.issue,
          ticket.priority,
          ticket.assigned,
          ticket.status,
        ])}
        empty="No matching support tickets"
      />
    </>
  );
}
