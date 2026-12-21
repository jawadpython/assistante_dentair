export function escapeCsvCell(value: unknown) {
  let text = value == null ? "" : String(value);

  // Prefix spreadsheet formula-like values to prevent CSV formula injection.
  if (/^[\s]*[=+\-@]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replaceAll('"', '""')}"`;
}

export function toCsv(rows: Array<Array<unknown>>) {
  return rows.map((row) => row.map(escapeCsvCell).join(";")).join("\r\n");
}
