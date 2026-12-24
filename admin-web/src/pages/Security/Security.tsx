/**
 * Page: Security
 * Access metrics and the access event log.
 */

import { Tiles } from "../../components/common/Tiles";
import { Table } from "../../components/tables/Table";
import { METRICS } from "../../constants/metrics";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { useLoad } from "../../hooks/useLoad";
import { securityApi } from "../../services/api/securityApi";
import { metricTiles } from "../../utils/metrics";

/** Shows security statistics and events. */
export function Security() {
  const { data } = useLoad(securityApi.listEvents);
  const stats = useLoad(securityApi.getStats);

  return (
    <>
      <Tiles items={metricTiles(METRICS.security, stats.data)} />
      <Table
        grow
        head={TABLE_HEADS.security}
        rows={(data ?? []).map((event) => [
          event.time,
          event.source,
          event.device,
          event.ip,
          event.status,
        ])}
        empty="No security events yet"
      />
    </>
  );
}
