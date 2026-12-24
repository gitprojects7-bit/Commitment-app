/**
 * Page: Upgrade
 * Premium plan choices.
 */

import { useApp } from "../../context/AppContext";
import { Clay } from "../../components/common/Clay";
import { Screen } from "../../layouts/Screen";
import { Payment } from "./Payment";

/** Plan selection screen. */
export function Upgrade() {
  const { nav, toast } = useApp();
  /** Renders one plan card. */
  const card = (
    title: string,
    price: string,
    text: string,
    hi: boolean,
    go: () => void,
  ) => (
    <Clay
      r={24}
      a={hi ? "#E8F8FF" : undefined}
      b={hi ? "#BFE6F8" : "#D6F0FF"}
      className="plan"
      key={title}
    >
      <div className="between">
        <h3>{title}</h3>
        <b className="price">{price}</b>
      </div>
      <p className="muted">{text}</p>
      <button className="btn block" onClick={go}>
        CHOOSE {title.toUpperCase()} PLAN
      </button>
    </Clay>
  );
  return (
    <Screen title="Upgrade Subscription">
      {card(
        "Monthly",
        "₹199 / month",
        "Flexible access with monthly renewal.",
        true,
        () => void nav.push(<Payment />),
      )}
      {card(
        "Yearly",
        "₹1,999 / year",
        "Save more with annual access.",
        false,
        () => toast("Yearly plan is coming soon."),
      )}
    </Screen>
  );
}
