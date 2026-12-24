/**
 * Page: Payment
 * Payment for the Premium plan.
 */

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { backend } from "../../services/api/backend";
import { Screen } from "../../layouts/Screen";
import { Clay } from "../../components/common/Clay";
import { Select } from "../../components/forms/Select";
import { Icon } from "../../components/common/Icon";

/** Payment screen. */
export function Payment() {
  const { nav, user, run, setUser, busy } = useApp();
  const [method, setMethod] = useState("UPI");
  /** Starts the subscription payment. */
  async function pay() {
    if (!user) return;
    if (
      await run(async () => {
        setUser(
          await backend.subscribe({
            user,
            plan: "Monthly",
            paymentMethod: method,
          }),
        );
      })
    )
      nav.root();
  }
  return (
    <Screen title="Payment Method">
      <Clay r={26} className="form">
        <h1 className="ctr sm">Complete monthly upgrade</h1>
        <Select
          label="Payment method"
          value={method}
          options={[
            "UPI",
            { value: "Card", label: "Credit / debit card" },
            "Net banking",
          ]}
          onChange={setMethod}
        />
        <button className="btn block" disabled={busy} onClick={pay}>
          <Icon n="lock" /> PAY ₹199 AND UPGRADE
        </button>
      </Clay>
    </Screen>
  );
}
