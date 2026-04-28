import { NextResponse } from "next/server";

// ---------------------------------------------------------------------------
// Mock import job data — used until the database layer is connected.
// ---------------------------------------------------------------------------

interface MockImportJob {
  id: string;
  fileName: string;
  fileSize: number;
  dataType: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
  totalRecords: number;
  processedRecords: number;
  errorCount: number;
  errors: { row: number; field: string; message: string }[] | null;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  createdBy: { id: string; name: string; email: string } | null;
}

const MOCK_JOBS: Record<string, MockImportJob> = {
  "1": {
    id: "1",
    fileName: "sales_q1_2026.csv",
    fileSize: 2_456_320,
    dataType: "SALES_HISTORY",
    status: "COMPLETED",
    totalRecords: 24302,
    processedRecords: 24302,
    errorCount: 0,
    errors: null,
    createdAt: "2026-04-23T10:15:00Z",
    startedAt: "2026-04-23T10:15:01Z",
    completedAt: "2026-04-23T10:15:48Z",
    createdBy: {
      id: "usr-001",
      name: "Connor O'Dea",
      email: "connor@upscaledinc.com",
    },
  },
  "2": {
    id: "2",
    fileName: "inventory_snapshot_apr22.csv",
    fileSize: 1_024_768,
    dataType: "INVENTORY_LEVELS",
    status: "COMPLETED",
    totalRecords: 12847,
    processedRecords: 12844,
    errorCount: 3,
    errors: [
      {
        row: 1024,
        field: "quantity",
        message: 'quantity "-5" must be a non-negative number',
      },
      {
        row: 5612,
        field: "sku",
        message:
          'SKU "A" is invalid — must be 3-20 alphanumeric characters, hyphens, or underscores',
      },
      {
        row: 9801,
        field: "warehouseCode",
        message: 'Required field "warehouseCode" is missing or empty',
      },
    ],
    createdAt: "2026-04-22T14:30:00Z",
    startedAt: "2026-04-22T14:30:02Z",
    completedAt: "2026-04-22T14:31:15Z",
    createdBy: {
      id: "usr-001",
      name: "Connor O'Dea",
      email: "connor@upscaledinc.com",
    },
  },
  "3": {
    id: "3",
    fileName: "new_skus_april.csv",
    fileSize: 45_200,
    dataType: "PRODUCT_CATALOG",
    status: "COMPLETED",
    totalRecords: 156,
    processedRecords: 156,
    errorCount: 0,
    errors: null,
    createdAt: "2026-04-20T09:00:00Z",
    startedAt: "2026-04-20T09:00:01Z",
    completedAt: "2026-04-20T09:00:03Z",
    createdBy: {
      id: "usr-001",
      name: "Connor O'Dea",
      email: "connor@upscaledinc.com",
    },
  },
  "4": {
    id: "4",
    fileName: "supplier_update.csv",
    fileSize: 12_800,
    dataType: "SUPPLIER_DATA",
    status: "COMPLETED",
    totalRecords: 47,
    processedRecords: 45,
    errorCount: 2,
    errors: [
      {
        row: 12,
        field: "contactEmail",
        message: 'contactEmail "not-an-email" is not a valid email address',
      },
      {
        row: 33,
        field: "leadTimeDays",
        message: 'leadTimeDays "-3" must be a positive number',
      },
    ],
    createdAt: "2026-04-18T16:45:00Z",
    startedAt: "2026-04-18T16:45:01Z",
    completedAt: "2026-04-18T16:45:04Z",
    createdBy: {
      id: "usr-001",
      name: "Connor O'Dea",
      email: "connor@upscaledinc.com",
    },
  },
  "5": {
    id: "5",
    fileName: "sales_march.csv",
    fileSize: 3_200_000,
    dataType: "SALES_HISTORY",
    status: "COMPLETED",
    totalRecords: 31204,
    processedRecords: 31204,
    errorCount: 0,
    errors: null,
    createdAt: "2026-04-15T11:20:00Z",
    startedAt: "2026-04-15T11:20:01Z",
    completedAt: "2026-04-15T11:21:10Z",
    createdBy: {
      id: "usr-001",
      name: "Connor O'Dea",
      email: "connor@upscaledinc.com",
    },
  },
  "6": {
    id: "6",
    fileName: "inventory_corrections.csv",
    fileSize: 89_400,
    dataType: "INVENTORY_LEVELS",
    status: "FAILED",
    totalRecords: 342,
    processedRecords: 324,
    errorCount: 18,
    errors: [
      {
        row: 15,
        field: "sku",
        message: 'Required field "sku" is missing or empty',
      },
      {
        row: 42,
        field: "quantity",
        message: 'quantity "abc" must be a non-negative number',
      },
      {
        row: 78,
        field: "warehouseCode",
        message: 'Required field "warehouseCode" is missing or empty',
      },
    ],
    createdAt: "2026-04-10T08:00:00Z",
    startedAt: "2026-04-10T08:00:01Z",
    completedAt: "2026-04-10T08:00:12Z",
    createdBy: {
      id: "usr-001",
      name: "Connor O'Dea",
      email: "connor@upscaledinc.com",
    },
  },
};

// ---------------------------------------------------------------------------
// GET /api/import/[id] — Retrieve import job details
// ---------------------------------------------------------------------------

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const job = MOCK_JOBS[id];

    if (!job) {
      return NextResponse.json(
        {
          success: false,
          error: `Import job with id "${id}" not found`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: job,
    });
  } catch (err) {
    console.error("[GET /api/import/[id]] Unexpected error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error while retrieving import job",
      },
      { status: 500 }
    );
  }
}
