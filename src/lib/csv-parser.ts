/**
 * Lightweight CSV parser — no external dependencies.
 *
 * Handles:
 *  - First row as headers
 *  - Quoted fields (fields containing commas, quotes, or newlines)
 *  - Escaped double-quotes inside quoted fields ("")
 *  - Whitespace trimming on headers and values
 */

export interface CsvParseResult {
  headers: string[];
  rows: Record<string, string>[];
}

const enum State {
  FieldStart,
  UnquotedField,
  QuotedField,
  QuoteInQuotedField,
}

/**
 * Parse a raw CSV string into an array of objects keyed by header names.
 *
 * @param csv  The full CSV file content as a string.
 * @returns    An object with `headers` and `rows`.
 * @throws     If the CSV is empty or contains no data rows.
 */
export function parseCsv(csv: string): CsvParseResult {
  if (!csv || csv.trim().length === 0) {
    throw new CsvParseError("CSV file is empty");
  }

  const records = tokenize(csv);

  if (records.length === 0) {
    throw new CsvParseError("CSV file is empty");
  }

  const headers = records[0].map((h) => h.trim());

  if (headers.length === 0 || headers.every((h) => h === "")) {
    throw new CsvParseError("CSV file has no valid headers");
  }

  // Check for duplicate headers
  const seen = new Set<string>();
  for (const header of headers) {
    if (header === "") continue;
    const lower = header.toLowerCase();
    if (seen.has(lower)) {
      throw new CsvParseError(`Duplicate header: "${header}"`);
    }
    seen.add(lower);
  }

  if (records.length < 2) {
    throw new CsvParseError("CSV file has headers but no data rows");
  }

  const rows: Record<string, string>[] = [];

  for (let i = 1; i < records.length; i++) {
    const record = records[i];

    // Skip completely empty rows
    if (record.length === 1 && record[0].trim() === "") {
      continue;
    }

    const row: Record<string, string> = {};
    for (let j = 0; j < headers.length; j++) {
      const value = j < record.length ? record[j].trim() : "";
      row[headers[j]] = value;
    }
    rows.push(row);
  }

  if (rows.length === 0) {
    throw new CsvParseError("CSV file has headers but no data rows");
  }

  return { headers, rows };
}

/**
 * Tokenize the CSV into a two-dimensional array of strings.
 * Each element of the outer array is a record (row);
 * each element of the inner array is a field (cell).
 */
function tokenize(csv: string): string[][] {
  const records: string[][] = [];
  let currentRecord: string[] = [];
  let field = "";
  let state: State = State.FieldStart;

  for (let i = 0; i < csv.length; i++) {
    const ch = csv[i];

    switch (state) {
      case State.FieldStart:
        if (ch === '"') {
          state = State.QuotedField;
        } else if (ch === ",") {
          currentRecord.push(field);
          field = "";
          // stay in FieldStart
        } else if (ch === "\r") {
          // possible \r\n
          if (i + 1 < csv.length && csv[i + 1] === "\n") {
            i++; // skip \n
          }
          currentRecord.push(field);
          field = "";
          records.push(currentRecord);
          currentRecord = [];
        } else if (ch === "\n") {
          currentRecord.push(field);
          field = "";
          records.push(currentRecord);
          currentRecord = [];
        } else {
          field += ch;
          state = State.UnquotedField;
        }
        break;

      case State.UnquotedField:
        if (ch === ",") {
          currentRecord.push(field);
          field = "";
          state = State.FieldStart;
        } else if (ch === "\r") {
          if (i + 1 < csv.length && csv[i + 1] === "\n") {
            i++;
          }
          currentRecord.push(field);
          field = "";
          records.push(currentRecord);
          currentRecord = [];
          state = State.FieldStart;
        } else if (ch === "\n") {
          currentRecord.push(field);
          field = "";
          records.push(currentRecord);
          currentRecord = [];
          state = State.FieldStart;
        } else {
          field += ch;
        }
        break;

      case State.QuotedField:
        if (ch === '"') {
          state = State.QuoteInQuotedField;
        } else {
          // Everything inside quotes is literal — including commas and newlines
          field += ch;
        }
        break;

      case State.QuoteInQuotedField:
        if (ch === '"') {
          // Escaped double-quote
          field += '"';
          state = State.QuotedField;
        } else if (ch === ",") {
          currentRecord.push(field);
          field = "";
          state = State.FieldStart;
        } else if (ch === "\r") {
          if (i + 1 < csv.length && csv[i + 1] === "\n") {
            i++;
          }
          currentRecord.push(field);
          field = "";
          records.push(currentRecord);
          currentRecord = [];
          state = State.FieldStart;
        } else if (ch === "\n") {
          currentRecord.push(field);
          field = "";
          records.push(currentRecord);
          currentRecord = [];
          state = State.FieldStart;
        } else {
          // Characters after closing quote but before delimiter — include them
          field += ch;
          state = State.UnquotedField;
        }
        break;
    }
  }

  // Flush final field / record
  if (field !== "" || currentRecord.length > 0) {
    currentRecord.push(field);
    records.push(currentRecord);
  }

  return records;
}

/**
 * Custom error class for CSV parsing issues.
 */
export class CsvParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CsvParseError";
  }
}
