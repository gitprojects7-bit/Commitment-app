/**
 * Page: Reports
 * One card per report.
 */

import { useState } from "react";
import { Icon } from "../../components/common/Icon";
import { REPORTS } from "../../constants/reports";
import { reportApi } from "../../services/api/reportApi";
import { saveBlob } from "../../utils/download";

/** Shows the report cards. */
export function Reports() {
  const [notice, setNotice] = useState("");

  /** Requests a report and downloads it. */
  async function generate(title: string) {
    const file = await reportApi.generate(title);
    if (!file) {
      setNotice(`No data available for ${title}.`);
      return;
    }
    setNotice("");
    saveBlob(file.blob, file.filename);
  }

  return (
    <>
      <div className="reports">
        {REPORTS.map((report) => (
          <div className={`card report ${report.tone}`} key={report.title}>
            <Icon name={report.icon} />
            <h3>{report.title}</h3>
            <p className="muted">{report.description}</p>
            <button
              className="btn plain"
              onClick={() => void generate(report.title)}
            >
              View & Generate Report
            </button>
          </div>
        ))}
      </div>
      {notice && (
        <p className="message" role="status">
          {notice}
        </p>
      )}
    </>
  );
}
