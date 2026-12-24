/**
 * Page: AuditLogs
 * Searchable, filterable history of admin actions.
 */

import { useState } from "react";
import { FilterSelect } from "../../components/common/FilterSelect";
import { Table } from "../../components/tables/Table";
import { AUDIT_AGE_LIMIT, OPTIONS } from "../../constants/options";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { useLoad } from "../../hooks/useLoad";
import { auditApi } from "../../services/api/auditApi";
import { matches, unique } from "../../utils/search";

/** Shows the audit log with filters. */
export function AuditLogs() {
  const { data } = useLoad(auditApi.list);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    admin: "All",
    module: "All",
    action: "All",
    date: "All",
  });

  const all = data ?? [];
  const rows = all.filter((entry) => {
    const matchesSearch = matches(
      query,
      entry.time,
      entry.admin,
      entry.action,
      entry.module,
      entry.record,
      entry.result,
      entry.details,
    );
    const matchesAdmin = filters.admin === "All" || entry.admin === filters.admin;
    const matchesModule =
      filters.module === "All" || entry.module === filters.module;
    const matchesAction =
      filters.action === "All" || entry.action === filters.action;
    const withinDate = entry.ageDays <= (AUDIT_AGE_LIMIT[filters.date] ?? Infinity);
    return (
      matchesSearch &&
      matchesAdmin &&
      matchesModule &&
      matchesAction &&
      withinDate
    );
  });

  return (
    <>
      <div className="card filters">
        <input
          placeholder="Search audit log..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <FilterSelect
          value={filters.admin}
          options={unique(all.map((entry) => entry.admin))}
          all="All Admins"
          onChange={(admin) => setFilters({ ...filters, admin })}
        />
        <FilterSelect
          value={filters.module}
          options={OPTIONS.auditModule}
          all="All Modules"
          onChange={(module) => setFilters({ ...filters, module })}
        />
        <FilterSelect
          value={filters.action}
          options={unique(all.map((entry) => entry.action))}
          all="All Actions"
          onChange={(action) => setFilters({ ...filters, action })}
        />
        <FilterSelect
          value={filters.date}
          options={OPTIONS.auditDate}
          all="All dates"
          onChange={(date) => setFilters({ ...filters, date })}
        />
      </div>
      <Table
        grow
        head={TABLE_HEADS.audit}
        rows={rows.map((entry) => [
          entry.time,
          entry.admin,
          entry.action,
          entry.module,
          entry.record,
          entry.result,
        ])}
        empty="No audit records match these filters."
      />
    </>
  );
}
