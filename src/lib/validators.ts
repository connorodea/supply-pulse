/**
 * Data validation functions for each CSV import data type.
 *
 * Each validator checks required fields, format constraints, and
 * generates warnings for data quality issues (e.g. duplicate SKUs).
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ValidationError {
  row: number;
  field: string;
  message: string;
}

export interface ValidationWarning {
  row: number;
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  totalRows: number;
  validRows: number;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

/** SKU: 3-20 alphanumeric characters (plus hyphens and underscores) */
const SKU_REGEX = /^[A-Za-z0-9_-]{3,20}$/;

/** Simple email regex — intentionally permissive */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** ISO date (YYYY-MM-DD) or US date (MM/DD/YYYY) */
function isValidDate(value: string): boolean {
  // ISO format
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const d = new Date(value + "T00:00:00Z");
    return !isNaN(d.getTime());
  }
  // US format
  if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(value)) {
    const [month, day, year] = value.split("/").map(Number);
    const d = new Date(Date.UTC(year, month - 1, day));
    return (
      !isNaN(d.getTime()) &&
      d.getUTCFullYear() === year &&
      d.getUTCMonth() === month - 1 &&
      d.getUTCDate() === day
    );
  }
  return false;
}

/** Returns true when `value` is a positive finite number (> 0). */
function isPositiveNumber(value: string): boolean {
  const n = Number(value);
  return !isNaN(n) && isFinite(n) && n > 0;
}

/** Returns true when `value` is a non-negative finite number (>= 0). */
function isNonNegativeNumber(value: string): boolean {
  const n = Number(value);
  return !isNaN(n) && isFinite(n) && n >= 0;
}

function requireField(
  row: Record<string, string>,
  field: string,
  rowIndex: number,
  errors: ValidationError[]
): boolean {
  if (row[field] === undefined || row[field].trim() === "") {
    errors.push({
      row: rowIndex,
      field,
      message: `Required field "${field}" is missing or empty`,
    });
    return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// PRODUCT_CATALOG
// Required: sku, name
// Optional: category, unitCost, unitPrice, description, status
// ---------------------------------------------------------------------------

export function validateProductCatalog(
  rows: Record<string, string>[]
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const skusSeen = new Map<string, number>();
  let validRows = 0;

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 2; // +2 because row 1 is the header, data starts at 2
    const row = rows[i];
    let rowValid = true;

    // Required: sku
    if (requireField(row, "sku", rowNum, errors)) {
      const sku = row["sku"].trim();
      if (!SKU_REGEX.test(sku)) {
        errors.push({
          row: rowNum,
          field: "sku",
          message: `SKU "${sku}" is invalid — must be 3-20 alphanumeric characters, hyphens, or underscores`,
        });
        rowValid = false;
      } else {
        // Duplicate check
        const prevRow = skusSeen.get(sku.toLowerCase());
        if (prevRow !== undefined) {
          warnings.push({
            row: rowNum,
            field: "sku",
            message: `Duplicate SKU "${sku}" — first seen at row ${prevRow}`,
          });
        } else {
          skusSeen.set(sku.toLowerCase(), rowNum);
        }
      }
    } else {
      rowValid = false;
    }

    // Required: name
    if (!requireField(row, "name", rowNum, errors)) {
      rowValid = false;
    }

    // Optional numeric fields
    if (row["unitCost"] !== undefined && row["unitCost"].trim() !== "") {
      if (!isPositiveNumber(row["unitCost"])) {
        errors.push({
          row: rowNum,
          field: "unitCost",
          message: `unitCost "${row["unitCost"]}" must be a positive number`,
        });
        rowValid = false;
      }
    }

    if (row["unitPrice"] !== undefined && row["unitPrice"].trim() !== "") {
      if (!isPositiveNumber(row["unitPrice"])) {
        errors.push({
          row: rowNum,
          field: "unitPrice",
          message: `unitPrice "${row["unitPrice"]}" must be a positive number`,
        });
        rowValid = false;
      }
    }

    // Optional: status validation
    if (row["status"] !== undefined && row["status"].trim() !== "") {
      const validStatuses = ["ACTIVE", "DISCONTINUED", "END_OF_LIFE", "NEW"];
      if (!validStatuses.includes(row["status"].trim().toUpperCase())) {
        warnings.push({
          row: rowNum,
          field: "status",
          message: `status "${row["status"]}" is not a recognized value (expected: ${validStatuses.join(", ")})`,
        });
      }
    }

    if (rowValid) validRows++;
  }

  return {
    valid: errors.length === 0,
    totalRows: rows.length,
    validRows,
    errors,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// SALES_HISTORY
// Required: sku, date, quantity
// Optional: revenue, channel, customerId
// ---------------------------------------------------------------------------

export function validateSalesHistory(
  rows: Record<string, string>[]
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const skusSeen = new Map<string, number>();
  let validRows = 0;

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 2;
    const row = rows[i];
    let rowValid = true;

    // Required: sku
    if (requireField(row, "sku", rowNum, errors)) {
      const sku = row["sku"].trim();
      if (!SKU_REGEX.test(sku)) {
        errors.push({
          row: rowNum,
          field: "sku",
          message: `SKU "${sku}" is invalid — must be 3-20 alphanumeric characters, hyphens, or underscores`,
        });
        rowValid = false;
      } else {
        // Track SKUs for duplicate warning
        if (!skusSeen.has(sku.toLowerCase())) {
          skusSeen.set(sku.toLowerCase(), rowNum);
        }
      }
    } else {
      rowValid = false;
    }

    // Required: date
    if (requireField(row, "date", rowNum, errors)) {
      if (!isValidDate(row["date"].trim())) {
        errors.push({
          row: rowNum,
          field: "date",
          message: `date "${row["date"]}" is not a valid date (expected ISO YYYY-MM-DD or MM/DD/YYYY)`,
        });
        rowValid = false;
      }
    } else {
      rowValid = false;
    }

    // Required: quantity
    if (requireField(row, "quantity", rowNum, errors)) {
      if (!isNonNegativeNumber(row["quantity"].trim())) {
        errors.push({
          row: rowNum,
          field: "quantity",
          message: `quantity "${row["quantity"]}" must be a non-negative number`,
        });
        rowValid = false;
      }
    } else {
      rowValid = false;
    }

    // Optional: revenue
    if (row["revenue"] !== undefined && row["revenue"].trim() !== "") {
      if (!isNonNegativeNumber(row["revenue"])) {
        errors.push({
          row: rowNum,
          field: "revenue",
          message: `revenue "${row["revenue"]}" must be a non-negative number`,
        });
        rowValid = false;
      }
    }

    if (rowValid) validRows++;
  }

  return {
    valid: errors.length === 0,
    totalRows: rows.length,
    validRows,
    errors,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// INVENTORY_LEVELS
// Required: sku, warehouseCode, quantity
// Optional: lotNumber, expirationDate, reorderPoint
// ---------------------------------------------------------------------------

export function validateInventoryLevels(
  rows: Record<string, string>[]
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const skusSeen = new Map<string, number>();
  let validRows = 0;

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 2;
    const row = rows[i];
    let rowValid = true;

    // Required: sku
    if (requireField(row, "sku", rowNum, errors)) {
      const sku = row["sku"].trim();
      if (!SKU_REGEX.test(sku)) {
        errors.push({
          row: rowNum,
          field: "sku",
          message: `SKU "${sku}" is invalid — must be 3-20 alphanumeric characters, hyphens, or underscores`,
        });
        rowValid = false;
      } else {
        const prevRow = skusSeen.get(sku.toLowerCase());
        if (prevRow !== undefined) {
          warnings.push({
            row: rowNum,
            field: "sku",
            message: `Duplicate SKU "${sku}" — first seen at row ${prevRow}`,
          });
        } else {
          skusSeen.set(sku.toLowerCase(), rowNum);
        }
      }
    } else {
      rowValid = false;
    }

    // Required: warehouseCode
    if (!requireField(row, "warehouseCode", rowNum, errors)) {
      rowValid = false;
    }

    // Required: quantity
    if (requireField(row, "quantity", rowNum, errors)) {
      if (!isNonNegativeNumber(row["quantity"].trim())) {
        errors.push({
          row: rowNum,
          field: "quantity",
          message: `quantity "${row["quantity"]}" must be a non-negative number`,
        });
        rowValid = false;
      }
    } else {
      rowValid = false;
    }

    // Optional: expirationDate
    if (
      row["expirationDate"] !== undefined &&
      row["expirationDate"].trim() !== ""
    ) {
      if (!isValidDate(row["expirationDate"].trim())) {
        errors.push({
          row: rowNum,
          field: "expirationDate",
          message: `expirationDate "${row["expirationDate"]}" is not a valid date (expected ISO YYYY-MM-DD or MM/DD/YYYY)`,
        });
        rowValid = false;
      }
    }

    // Optional: reorderPoint
    if (row["reorderPoint"] !== undefined && row["reorderPoint"].trim() !== "") {
      if (!isNonNegativeNumber(row["reorderPoint"])) {
        errors.push({
          row: rowNum,
          field: "reorderPoint",
          message: `reorderPoint "${row["reorderPoint"]}" must be a non-negative number`,
        });
        rowValid = false;
      }
    }

    if (rowValid) validRows++;
  }

  return {
    valid: errors.length === 0,
    totalRows: rows.length,
    validRows,
    errors,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// SUPPLIER_DATA
// Required: name, code
// Optional: contactName, contactEmail, leadTimeDays, onTimeRate
// ---------------------------------------------------------------------------

export function validateSupplierData(
  rows: Record<string, string>[]
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const codesSeen = new Map<string, number>();
  let validRows = 0;

  for (let i = 0; i < rows.length; i++) {
    const rowNum = i + 2;
    const row = rows[i];
    let rowValid = true;

    // Required: name
    if (!requireField(row, "name", rowNum, errors)) {
      rowValid = false;
    }

    // Required: code
    if (requireField(row, "code", rowNum, errors)) {
      const code = row["code"].trim();
      const prevRow = codesSeen.get(code.toLowerCase());
      if (prevRow !== undefined) {
        warnings.push({
          row: rowNum,
          field: "code",
          message: `Duplicate supplier code "${code}" — first seen at row ${prevRow}`,
        });
      } else {
        codesSeen.set(code.toLowerCase(), rowNum);
      }
    } else {
      rowValid = false;
    }

    // Optional: contactEmail
    if (
      row["contactEmail"] !== undefined &&
      row["contactEmail"].trim() !== ""
    ) {
      if (!EMAIL_REGEX.test(row["contactEmail"].trim())) {
        errors.push({
          row: rowNum,
          field: "contactEmail",
          message: `contactEmail "${row["contactEmail"]}" is not a valid email address`,
        });
        rowValid = false;
      }
    }

    // Optional: leadTimeDays
    if (
      row["leadTimeDays"] !== undefined &&
      row["leadTimeDays"].trim() !== ""
    ) {
      if (!isPositiveNumber(row["leadTimeDays"])) {
        errors.push({
          row: rowNum,
          field: "leadTimeDays",
          message: `leadTimeDays "${row["leadTimeDays"]}" must be a positive number`,
        });
        rowValid = false;
      }
    }

    // Optional: onTimeRate
    if (row["onTimeRate"] !== undefined && row["onTimeRate"].trim() !== "") {
      const rate = Number(row["onTimeRate"]);
      if (isNaN(rate) || rate < 0 || rate > 100) {
        errors.push({
          row: rowNum,
          field: "onTimeRate",
          message: `onTimeRate "${row["onTimeRate"]}" must be a number between 0 and 100`,
        });
        rowValid = false;
      }
    }

    if (rowValid) validRows++;
  }

  return {
    valid: errors.length === 0,
    totalRows: rows.length,
    validRows,
    errors,
    warnings,
  };
}
