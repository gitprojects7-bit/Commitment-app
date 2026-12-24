/**
 * Page: Notifications
 * Delivery health percentages and the delivery log.
 */

import { Bar } from "../../components/common/Bar";
import { Icon } from "../../components/common/Icon";
import { Table } from "../../components/tables/Table";
import { METRICS } from "../../constants/metrics";
import { TABLE_HEADS } from "../../constants/tableHeads";
import { useLoad } from "../../hooks/useLoad";
import { notificationApi } from "../../services/api/notificationApi";

/** Shows notification delivery status. */
export function Notifications() {
  const { data } = useLoad(notificationApi.listDeliveries);
  const stats = useLoad(notificationApi.getStats);

  /** Returns a stat value as a percentage number. */
  function percent(key: string) {
    return Number(stats.data?.[key] ?? 0);
  }

  return (
    <>
      <h3>Push & Email Delivery Health</h3>
      <div className="stats">
        {METRICS.notificationHealth.map((def) => (
          <div className={`card stat ${def.tone}`} key={def.key}>
            <i>
              <Icon name={def.icon ?? "send"} />
            </i>
            <div className="health">
              <span>
                {def.label}
                <b>{percent(def.key)}%</b>
              </span>
              <Bar value={percent(def.key)} />
            </div>
          </div>
        ))}
      </div>
      <h3>Notification Delivery</h3>
      <Table
        head={TABLE_HEADS.deliveries}
        rows={(data ?? []).map((item) => [
          item.time,
          item.user,
          item.alert,
          item.channel,
          item.status,
        ])}
        empty="No notifications yet"
      />
    </>
  );
}
