/**
 * Utility: PDF
 * Builds simple table PDFs in the browser without a library.
 */

import { formatDate } from "./format";
import { saveBlob } from "./download";


/** Cleans and escapes text so it is safe inside a PDF. */
function pdfText(value: string | number): string {
  return String(value)
    .replace(/[^\x20-\x7E]/g, "?")
    .replace(/[\\()]/g, "\\$&");
}


/** Creates the PDF content for a titled table. */
function buildTablePdf(
  title: string,
  head: string[],
  rows: (string | number)[][],
): string {
  const pageWidth = 842;
  const pageHeight = 595;
  const margin = 40;
  const rowHeight = 18;
  const columnWidth = (pageWidth - 2 * margin) / head.length;
  const maxChars = Math.floor((columnWidth - 8) / 4.8);
  const rowsPerPage = Math.floor((pageHeight - 2 * margin - 60) / rowHeight);
  const headerY = pageHeight - margin - 44;
  const generated = formatDate(new Date());


  /** Prepares the text of one table cell. */
  function cell(value: string | number): string {
    const text = String(value);
    const short =
      text.length > maxChars ? `${text.slice(0, maxChars - 1)}.` : text;
    return pdfText(short);
  }

  const pages: (string | number)[][][] = [];
  for (let i = 0; i < Math.max(rows.length, 1); i += rowsPerPage) {
    pages.push(rows.slice(i, i + rowsPerPage));
  }

 
  /** Draws the content of one PDF page. */
  function pageContent(chunk: (string | number)[][], index: number): string {
    const footer = `Generated ${generated} - Page ${index + 1} of ${pages.length}`;
    const lines: string[] = [
      `BT /F2 16 Tf 1 0 0 1 ${margin} ${pageHeight - margin} Tm (${pdfText(title)}) Tj ET`,
      `BT /F1 9 Tf 1 0 0 1 ${margin} ${pageHeight - margin - 16} Tm (${pdfText(footer)}) Tj ET`,
      "BT /F2 10 Tf",
    ];
    head.forEach((label, column) => {
      const x = margin + column * columnWidth;
      lines.push(`1 0 0 1 ${x} ${headerY} Tm (${cell(label)}) Tj`);
    });
    lines.push("ET", "BT /F1 9 Tf");
    chunk.forEach((row, rowIndex) => {
      const y = headerY - (rowIndex + 1) * rowHeight;
      row.forEach((value, column) => {
        const x = margin + column * columnWidth;
        lines.push(`1 0 0 1 ${x} ${y} Tm (${cell(value)}) Tj`);
      });
    });
    if (rows.length === 0) {
      const y = headerY - rowHeight;
      lines.push(`1 0 0 1 ${margin} ${y} Tm (No records found.) Tj`);
    }
    lines.push("ET");
    return lines.join("\n");
  }

  const objects: string[] = [
    "",
    "",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  ];
  const pageIds: number[] = [];
  pages.forEach((chunk, index) => {
    const content = pageContent(chunk, index);
    objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    const contentId = objects.length;
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    pageIds.push(objects.length);
  });
  objects[0] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((body, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets
    .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
    .join("");
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf;
}


/** Builds a table PDF and downloads it. */
export function downloadPdf(
  title: string,
  head: string[],
  rows: (string | number)[][],
  filename: string,
) {
  const pdf = buildTablePdf(title, head, rows);
  saveBlob(new Blob([pdf], { type: "application/pdf" }), filename);
}
