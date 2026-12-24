/**
 * Types: Report
 * Data shapes for report.
 */

/** A downloadable report file. */
export interface ReportFile {
  blob: Blob;
  filename: string;
}
