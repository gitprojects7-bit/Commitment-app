/**
 * Page: Locations
 * Travel metrics and users grouped by city.
 */

import { useState, type FormEvent } from "react";
import { Tiles } from "../../components/common/Tiles";
import { Table } from "../../components/tables/Table";
import { METRICS } from "../../constants/metrics";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { useLoad } from "../../hooks/useLoad";
import { locationApi } from "../../services/api/locationApi";
import { userApi } from "../../services/api/userApi";
import { matches } from "../../utils/search";
import { metricTiles } from "../../utils/metrics";

/** Shows location data and the city search. */
export function Locations() {
  const users = useLoad(userApi.list);
  const stats = useLoad(locationApi.getStats);
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");

  const found = (users.data ?? []).filter((user) =>
    matches(query, user.name, user.email, user.address ?? ""),
  );

  const cityCounts: Record<string, number> = {};
  found.forEach((user) => {
    const city = user.address?.split(",")[0].trim() || "Unknown";
    cityCounts[city] = (cityCounts[city] ?? 0) + 1;
  });
  const cities = Object.entries(cityCounts);

  /** Applies the city search. */
  function handleSearch(event: FormEvent) {
    event.preventDefault();
    setQuery(text);
  }

  return (
    <>
      <h3>Location & Travel Overview</h3>
      <Tiles items={metricTiles(METRICS.location, stats.data ?? {})} />
      <form className="card filters" onSubmit={handleSearch}>
        <input
          placeholder="Search city or user..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn">Search</button>
      </form>
      <div className="bar">
        <h3>Users by city</h3>
        <span className="muted">
          {found.length} users · {cities.length} cities
        </span>
      </div>
      <Table
        head={TABLE_HEADS.cities}
        rows={cities}
        empty="No users found for this search."
      />
    </>
  );
}
