/**
 * Component: Confirm
 * Yes / No confirmation popup.
 */

import { Dialog } from "./Dialog";

/** Yes / No confirmation popup. */
export function Confirm({
  title,
  text,
  yes,
  onYes,
  onNo,
  danger,
}: {
  title: string;
  text: string;
  yes: string;
  onYes: () => void;
  onNo: () => void;
  danger?: boolean;
}) {
  return (
    <Dialog
      title={title}
      actions={
        <>
          <button className="tb" onClick={onNo}>
            CANCEL
          </button>
          <button className={`tb ${danger ? "danger" : ""}`} onClick={onYes}>
            {yes}
          </button>
        </>
      }
    >
      <p>{text}</p>
    </Dialog>
  );
}
