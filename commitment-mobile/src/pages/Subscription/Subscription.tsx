/**
 * Page: Subscription
 * Current subscription status.
 */

import { useApp } from "../../context/AppContext";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Icon } from "../../components/common/Icon";
import { Upgrade } from "./Upgrade";

/** Subscription screen. */
export function Subscription() {
  const { nav, user } = useApp();
  const active = user?.subscriptionActive ?? false;
  return (
    <Screen title="Subscription">
      <Clay r={26} className="form">
        <Clay r={22} a="#BFEAFF" b="#8EDBFF" className="hero">
          <Icon n="workspace_premium" />
        </Clay>
        <h1 className="ctr">Your subscription</h1>
        <p className="muted ctr">{user?.name ?? ""}</p>
        <Clay r={20} b="#D6F0FF" className="plan">
          <div className="between">
            <h3>
              {active ? `${user?.subscriptionPlan} plan` : "Monthly plan"}
            </h3>
            <span className={`badge ${active ? "ok" : "no"}`}>
              {active ? "ACTIVE" : "INACTIVE"}
            </span>
          </div>
          <p className="muted">
            Full access to commitments, reminders, saved data, and meeting
            tools.
          </p>
          <b>{active ? `Plan: ${user?.subscriptionPlan}` : "No active plan"}</b>
          <p className="muted">
            {active ? "Renews monthly" : "Choose an upgrade plan to continue"}
          </p>
        </Clay>
        <button
          className="btn block"
          onClick={() => void nav.push(<Upgrade />)}
        >
          <Icon n={active ? "autorenew" : "arrow_upward"} />{" "}
          {active ? "MANAGE SUBSCRIPTION" : "UPGRADE SUBSCRIPTION"}
        </button>
      </Clay>
    </Screen>
  );
}
