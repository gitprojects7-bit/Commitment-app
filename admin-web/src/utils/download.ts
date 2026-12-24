/**
 * Utility: Download
 * Browser file download helper.
 */

/** Saves a file to the user's device under the given name. */
export function saveBlob(blob: Blob, filename: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}
