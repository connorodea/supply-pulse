import { NextResponse } from "next/server";
import { parseCsv, CsvParseError } from "@/lib/csv-parser";
import {
  validateProductCatalog,
  validateSalesHistory,
  validateInventoryLevels,
  validateSupplierData,
  type ValidationResult,
} from "@/lib/validators";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

const VALID_DATA_TYPES = [
  "PRODUCT_CATALOG",
  "SALES_HISTORY",
  "INVENTORY_LEVELS",
  "SUPPLIER_DATA",
] as const;

type DataType = (typeof VALID_DATA_TYPES)[number];

// Maps each data type to its required CSV column headers
const REQUIRED_HEADERS: Record<DataType, string[]> = {
  PRODUCT_CATALOG: ["sku", "name"],
  SALES_HISTORY: ["sku", "date", "quantity"],
  INVENTORY_LEVELS: ["sku", "warehouseCode", "quantity"],
  SUPPLIER_DATA: ["name", "code"],
};

// ---------------------------------------------------------------------------
// POST /api/import — CSV Upload & Validation
// ---------------------------------------------------------------------------

export async function POST(request: Request) {
  try {
    // ── 1. Parse multipart form data ───────────────────────────────────
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request — expected multipart form data",
        },
        { status: 400 }
      );
    }

    // ── 2. Extract and validate the dataType field ─────────────────────
    const dataTypeRaw = formData.get("dataType");
    if (!dataTypeRaw || typeof dataTypeRaw !== "string") {
      return NextResponse.json(
        {
          success: false,
          error:
            'Missing "dataType" field — must be one of: ' +
            VALID_DATA_TYPES.join(", "),
        },
        { status: 400 }
      );
    }

    const dataType = dataTypeRaw.trim().toUpperCase() as DataType;
    if (!VALID_DATA_TYPES.includes(dataType)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid dataType "${dataTypeRaw}" — must be one of: ${VALID_DATA_TYPES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // ── 3. Extract and validate the file ───────────────────────────────
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing "file" field — must be a CSV file upload',
        },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { success: false, error: "Uploaded file is empty" },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          error: `File exceeds the 50 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB)`,
        },
        { status: 400 }
      );
    }

    // ── 4. Read file content ───────────────────────────────────────────
    let csvContent: string;
    try {
      csvContent = await file.text();
    } catch {
      return NextResponse.json(
        { success: false, error: "Failed to read file content" },
        { status: 400 }
      );
    }

    // ── 5. Parse CSV ───────────────────────────────────────────────────
    let parsed: { headers: string[]; rows: Record<string, string>[] };
    try {
      parsed = parseCsv(csvContent);
    } catch (err) {
      const message =
        err instanceof CsvParseError
          ? err.message
          : "Failed to parse CSV file";
      return NextResponse.json(
        { success: false, error: message },
        { status: 400 }
      );
    }

    // ── 6. Check required headers are present ──────────────────────────
    const lowerHeaders = parsed.headers.map((h) => h.toLowerCase());
    const requiredHeaders = REQUIRED_HEADERS[dataType];
    const missingHeaders = requiredHeaders.filter(
      (rh) => !lowerHeaders.includes(rh.toLowerCase())
    );

    if (missingHeaders.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `CSV is missing required columns for ${dataType}: ${missingHeaders.join(", ")}`,
          expectedColumns: requiredHeaders,
          foundColumns: parsed.headers,
        },
        { status: 400 }
      );
    }

    // ── 7. Run type-specific validation ────────────────────────────────
    let validation: ValidationResult;
    switch (dataType) {
      case "PRODUCT_CATALOG":
        validation = validateProductCatalog(parsed.rows);
        break;
      case "SALES_HISTORY":
        validation = validateSalesHistory(parsed.rows);
        break;
      case "INVENTORY_LEVELS":
        validation = validateInventoryLevels(parsed.rows);
        break;
      case "SUPPLIER_DATA":
        validation = validateSupplierData(parsed.rows);
        break;
    }

    // ── 8. Build preview (first 5 rows) ────────────────────────────────
    const preview = parsed.rows.slice(0, 5);

    // ── 9. Return response ─────────────────────────────────────────────
    return NextResponse.json({
      success: validation.valid,
      dataType,
      fileName: file.name,
      fileSize: file.size,
      totalRows: validation.totalRows,
      validRows: validation.validRows,
      errors: validation.errors,
      warnings: validation.warnings,
      preview,
      headers: parsed.headers,
    });
  } catch (err) {
    console.error("[POST /api/import] Unexpected error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error while processing the import",
      },
      { status: 500 }
    );
  }
}
