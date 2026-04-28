/**
 * prisma/seed.ts — Comprehensive seed script for SupplyPulse
 *
 * Populates the database with realistic demo data for an industrial
 * wholesale distribution company.
 *
 * Run: npx prisma db seed
 */

import { PrismaClient, Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Hash a password with bcrypt (10 rounds) */
async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

/** Return a date N days ago from today */
function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Return a date N days from today */
function daysFromNow(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() + n);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Return a date for day N of month M (0-indexed) relative to today's year */
function monthDate(monthsOffset: number, day: number = 1): Date {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsOffset, day);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Random integer between min and max inclusive */
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Random float between min and max with decimals */
function randFloat(min: number, max: number, decimals: number = 2): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

/** Pick a random element from an array */
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ---------------------------------------------------------------------------
// Main seed function
// ---------------------------------------------------------------------------

async function main() {
  console.log("==> Seeding SupplyPulse database...\n");

  // -------------------------------------------------------------------------
  // 1. Organization
  // -------------------------------------------------------------------------
  console.log("  Creating organization...");
  const org = await prisma.organization.create({
    data: {
      name: "UPSCALED Inc.",
      slug: "upscaled",
      industry: "Wholesale Distribution",
      timezone: "America/New_York",
      currency: "USD",
      plan: "PROFESSIONAL",
      skuLimit: 500,
      warehouseLimit: 5,
    },
  });

  // -------------------------------------------------------------------------
  // 2. Users
  // -------------------------------------------------------------------------
  console.log("  Creating users...");
  const passwordHash = await hashPassword("demo123");

  const usersData = [
    {
      email: "connor@upscaledinc.com",
      name: "Connor O'Dea",
      role: "ADMIN" as const,
    },
    {
      email: "sarah.chen@upscaledinc.com",
      name: "Sarah Chen",
      role: "MANAGER" as const,
    },
    {
      email: "mike.rodriguez@upscaledinc.com",
      name: "Mike Rodriguez",
      role: "PLANNER" as const,
    },
    {
      email: "emily.watson@upscaledinc.com",
      name: "Emily Watson",
      role: "PLANNER" as const,
    },
    {
      email: "james.kim@upscaledinc.com",
      name: "James Kim",
      role: "VIEWER" as const,
    },
  ];

  const users = await Promise.all(
    usersData.map((u) =>
      prisma.user.create({
        data: {
          email: u.email,
          name: u.name,
          role: u.role,
          passwordHash,
          organizationId: org.id,
          emailVerified: new Date(),
        },
      })
    )
  );

  const [connor, sarah, mike, emily] = users;

  // -------------------------------------------------------------------------
  // 3. Warehouses
  // -------------------------------------------------------------------------
  console.log("  Creating warehouses...");

  const warehousesData = [
    {
      name: "Dallas Distribution Center",
      code: "DAL-01",
      address: "4200 Industrial Blvd",
      city: "Dallas",
      state: "TX",
      country: "US",
      zipCode: "75247",
      capacity: 50000,
      currentUtilization: 72.5,
      type: "PRIMARY" as const,
    },
    {
      name: "Columbus Distribution Hub",
      code: "CMH-01",
      address: "1800 Logistics Parkway",
      city: "Columbus",
      state: "OH",
      country: "US",
      zipCode: "43228",
      capacity: 35000,
      currentUtilization: 64.8,
      type: "DISTRIBUTION_CENTER" as const,
    },
    {
      name: "Reno Fulfillment Center",
      code: "RNO-01",
      address: "900 Commerce Dr",
      city: "Reno",
      state: "NV",
      country: "US",
      zipCode: "89502",
      capacity: 25000,
      currentUtilization: 58.3,
      type: "SECONDARY" as const,
    },
  ];

  const warehouses = await Promise.all(
    warehousesData.map((w) =>
      prisma.warehouse.create({
        data: {
          ...w,
          organizationId: org.id,
        },
      })
    )
  );

  const [dallas, columbus, reno] = warehouses;

  // -------------------------------------------------------------------------
  // 4. Suppliers
  // -------------------------------------------------------------------------
  console.log("  Creating suppliers...");

  const suppliersData = [
    {
      name: "GlobalParts Manufacturing",
      code: "SUP-GP",
      contactName: "Li Wei",
      contactEmail: "lwei@globalparts.com",
      contactPhone: "+1-214-555-0101",
      city: "Shenzhen",
      country: "CN",
      avgLeadTimeDays: 8,
      onTimeRate: 98.2,
      qualityScore: 97.5,
      overallScore: 96.8,
      status: "ACTIVE" as const,
    },
    {
      name: "Precision Components Ltd",
      code: "SUP-PC",
      contactName: "Hans Mueller",
      contactEmail: "hmueller@precisioncomp.de",
      contactPhone: "+49-30-555-0202",
      city: "Munich",
      country: "DE",
      avgLeadTimeDays: 10,
      onTimeRate: 96.8,
      qualityScore: 98.1,
      overallScore: 95.4,
      status: "ACTIVE" as const,
    },
    {
      name: "Atlas Industrial Supply",
      code: "SUP-AI",
      contactName: "Robert Hayes",
      contactEmail: "rhayes@atlasindustrial.com",
      contactPhone: "+1-312-555-0303",
      city: "Chicago",
      state: "IL",
      country: "US",
      avgLeadTimeDays: 11,
      onTimeRate: 95.1,
      qualityScore: 94.2,
      overallScore: 93.7,
      status: "ACTIVE" as const,
    },
    {
      name: "CoreTech Materials",
      code: "SUP-CT",
      contactName: "Yuki Tanaka",
      contactEmail: "ytanaka@coretech.jp",
      contactPhone: "+81-3-555-0404",
      city: "Osaka",
      country: "JP",
      avgLeadTimeDays: 14,
      onTimeRate: 93.4,
      qualityScore: 96.0,
      overallScore: 92.1,
      status: "ACTIVE" as const,
    },
    {
      name: "Pacific Rim Distributors",
      code: "SUP-PR",
      contactName: "Chen Ming",
      contactEmail: "cming@pacificrim.com",
      contactPhone: "+886-2-555-0505",
      city: "Taipei",
      country: "TW",
      avgLeadTimeDays: 18,
      onTimeRate: 91.2,
      qualityScore: 90.5,
      overallScore: 89.8,
      status: "ACTIVE" as const,
    },
    {
      name: "MidWest Metal Works",
      code: "SUP-MW",
      contactName: "Jim Patterson",
      contactEmail: "jpatterson@midwestmetal.com",
      contactPhone: "+1-614-555-0606",
      city: "Cleveland",
      state: "OH",
      country: "US",
      avgLeadTimeDays: 15,
      onTimeRate: 88.7,
      qualityScore: 91.3,
      overallScore: 87.5,
      status: "ACTIVE" as const,
    },
    {
      name: "EuroSource GmbH",
      code: "SUP-ES",
      contactName: "Anna Schmidt",
      contactEmail: "aschmidt@eurosource.de",
      contactPhone: "+49-69-555-0707",
      city: "Frankfurt",
      country: "DE",
      avgLeadTimeDays: 22,
      onTimeRate: 85.3,
      qualityScore: 93.8,
      overallScore: 84.2,
      status: "PROBATION" as const,
    },
    {
      name: "QuickShip Logistics",
      code: "SUP-QS",
      contactName: "David Lee",
      contactEmail: "dlee@quickshiplog.com",
      contactPhone: "+1-702-555-0808",
      city: "Las Vegas",
      state: "NV",
      country: "US",
      avgLeadTimeDays: 20,
      onTimeRate: 82.1,
      qualityScore: 86.4,
      overallScore: 80.9,
      status: "ON_HOLD" as const,
    },
  ];

  const suppliers = await Promise.all(
    suppliersData.map((s) =>
      prisma.supplier.create({
        data: {
          ...s,
          organizationId: org.id,
        },
      })
    )
  );

  // -------------------------------------------------------------------------
  // 5. Products (20 SKUs)
  // -------------------------------------------------------------------------
  console.log("  Creating products...");

  const productsData: Array<{
    sku: string;
    name: string;
    description: string;
    category: string;
    subcategory: string;
    unitCost: number;
    unitPrice: number;
    unitOfMeasure: string;
    weight: number;
    status: "ACTIVE" | "DISCONTINUED" | "END_OF_LIFE" | "NEW";
    abcClass: "A" | "B" | "C";
    xyzClass: "X" | "Y" | "Z";
  }> = [
    {
      sku: "SKU-1024",
      name: "Industrial Bearing Kit",
      description:
        "High-precision bearing set for industrial machinery, includes 6 bearings with seals",
      category: "Bearings & Seals",
      subcategory: "Bearing Kits",
      unitCost: 45.5,
      unitPrice: 89.99,
      unitOfMeasure: "KIT",
      weight: 2.4,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "X",
    },
    {
      sku: "SKU-0892",
      name: "Hydraulic Pump Assembly",
      description:
        "Variable displacement piston pump, 3000 PSI rated, for mobile and industrial applications",
      category: "Hydraulics",
      subcategory: "Pumps",
      unitCost: 320.0,
      unitPrice: 599.99,
      unitOfMeasure: "EA",
      weight: 18.5,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "X",
    },
    {
      sku: "SKU-2156",
      name: "Precision Valve Set",
      description:
        "Stainless steel needle valve set with fine adjustment, 1/4in to 1in sizes",
      category: "Valves & Fittings",
      subcategory: "Valve Sets",
      unitCost: 78.25,
      unitPrice: 149.99,
      unitOfMeasure: "SET",
      weight: 3.8,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Y",
    },
    {
      sku: "SKU-0341",
      name: "Steel Flange Connector",
      description:
        "ANSI B16.5 forged steel weld-neck flange, 4in, Class 150",
      category: "Pipe & Fittings",
      subcategory: "Flanges",
      unitCost: 22.75,
      unitPrice: 44.99,
      unitOfMeasure: "EA",
      weight: 5.2,
      status: "ACTIVE",
      abcClass: "B",
      xyzClass: "X",
    },
    {
      sku: "SKU-1877",
      name: "Carbon Filter Module",
      description:
        "Activated carbon filter cartridge, 20in, for industrial air and water purification",
      category: "Filtration",
      subcategory: "Carbon Filters",
      unitCost: 34.0,
      unitPrice: 64.99,
      unitOfMeasure: "EA",
      weight: 1.8,
      status: "ACTIVE",
      abcClass: "B",
      xyzClass: "Y",
    },
    {
      sku: "SKU-4521",
      name: "Thermal Sensor Array",
      description:
        "8-channel industrial thermocouple array with digital readout, Type K, -200C to 1260C",
      category: "Sensors & Controls",
      subcategory: "Temperature Sensors",
      unitCost: 185.0,
      unitPrice: 349.99,
      unitOfMeasure: "EA",
      weight: 0.9,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Z",
    },
    {
      sku: "SKU-8834",
      name: "Heavy Duty Seal Kit",
      description:
        "Multi-application hydraulic cylinder seal kit, includes O-rings, wipers, and rod seals",
      category: "Bearings & Seals",
      subcategory: "Seal Kits",
      unitCost: 28.5,
      unitPrice: 54.99,
      unitOfMeasure: "KIT",
      weight: 0.6,
      status: "ACTIVE",
      abcClass: "B",
      xyzClass: "X",
    },
    {
      sku: "SKU-2291",
      name: "Pneumatic Actuator",
      description:
        "Double-acting pneumatic cylinder actuator, 63mm bore, 200mm stroke",
      category: "Pneumatics",
      subcategory: "Actuators",
      unitCost: 95.0,
      unitPrice: 179.99,
      unitOfMeasure: "EA",
      weight: 4.3,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Y",
    },
    {
      sku: "SKU-1156",
      name: "Stainless Steel Coupling",
      description:
        "316SS compression coupling, 1in OD tube, for corrosive fluid service",
      category: "Pipe & Fittings",
      subcategory: "Couplings",
      unitCost: 15.75,
      unitPrice: 29.99,
      unitOfMeasure: "EA",
      weight: 0.4,
      status: "ACTIVE",
      abcClass: "C",
      xyzClass: "X",
    },
    {
      sku: "SKU-9902",
      name: "Circuit Board Module",
      description:
        "Industrial PLC I/O expansion module, 16 digital inputs, 16 digital outputs",
      category: "Sensors & Controls",
      subcategory: "PLC Modules",
      unitCost: 210.0,
      unitPrice: 399.99,
      unitOfMeasure: "EA",
      weight: 0.3,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Z",
    },
    {
      sku: "SKU-3347",
      name: "Linear Motion Guide Rail",
      description:
        "Precision linear rail, 500mm length, with 2 bearing blocks, C-class accuracy",
      category: "Motion Control",
      subcategory: "Linear Guides",
      unitCost: 125.0,
      unitPrice: 239.99,
      unitOfMeasure: "SET",
      weight: 3.1,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Y",
    },
    {
      sku: "SKU-5560",
      name: "Industrial Motor Drive",
      description:
        "Variable frequency drive, 5HP, 480V 3-phase, with built-in EMC filter",
      category: "Motors & Drives",
      subcategory: "VFDs",
      unitCost: 445.0,
      unitPrice: 849.99,
      unitOfMeasure: "EA",
      weight: 7.2,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Z",
    },
    {
      sku: "SKU-7712",
      name: "Welding Wire Spool",
      description: "ER70S-6 mild steel MIG wire, 0.035in diameter, 44lb spool",
      category: "Welding Supplies",
      subcategory: "Wire",
      unitCost: 38.0,
      unitPrice: 72.99,
      unitOfMeasure: "SPOOL",
      weight: 44.0,
      status: "ACTIVE",
      abcClass: "B",
      xyzClass: "X",
    },
    {
      sku: "SKU-6643",
      name: "Safety Relief Valve",
      description:
        "ASME-rated pressure relief valve, 1in NPT, set at 150 PSI, bronze body",
      category: "Valves & Fittings",
      subcategory: "Relief Valves",
      unitCost: 62.0,
      unitPrice: 119.99,
      unitOfMeasure: "EA",
      weight: 1.9,
      status: "ACTIVE",
      abcClass: "B",
      xyzClass: "Y",
    },
    {
      sku: "SKU-4408",
      name: "Conveyor Belt Section",
      description:
        "PVC conveyor belt, 24in wide, 10ft length, 2-ply, oil-resistant",
      category: "Conveyors",
      subcategory: "Belts",
      unitCost: 88.0,
      unitPrice: 169.99,
      unitOfMeasure: "EA",
      weight: 15.0,
      status: "ACTIVE",
      abcClass: "B",
      xyzClass: "Z",
    },
    {
      sku: "SKU-2005",
      name: "Gear Reducer Unit",
      description:
        "Helical gear reducer, 20:1 ratio, C-face mount, 56C frame, 1750 RPM input",
      category: "Power Transmission",
      subcategory: "Gear Reducers",
      unitCost: 275.0,
      unitPrice: 524.99,
      unitOfMeasure: "EA",
      weight: 22.0,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Y",
    },
    {
      sku: "SKU-8170",
      name: "Compressed Air Dryer",
      description:
        "Refrigerated air dryer, 50 CFM capacity, 115V, with automatic drain",
      category: "Pneumatics",
      subcategory: "Air Treatment",
      unitCost: 520.0,
      unitPrice: 989.99,
      unitOfMeasure: "EA",
      weight: 35.0,
      status: "NEW",
      abcClass: "A",
      xyzClass: "Z",
    },
    {
      sku: "SKU-3901",
      name: "Shaft Collar Set",
      description:
        "Two-piece clamp-style shaft collars, assorted 1/2in to 2in bore, zinc-plated steel",
      category: "Power Transmission",
      subcategory: "Collars & Clamps",
      unitCost: 12.0,
      unitPrice: 22.99,
      unitOfMeasure: "SET",
      weight: 1.1,
      status: "ACTIVE",
      abcClass: "C",
      xyzClass: "X",
    },
    {
      sku: "SKU-0218",
      name: "Pressure Gauge Kit",
      description:
        "Liquid-filled pressure gauge kit, 0-300 PSI, 2.5in dial, includes snubber and valve",
      category: "Instrumentation",
      subcategory: "Pressure Gauges",
      unitCost: 42.0,
      unitPrice: 79.99,
      unitOfMeasure: "KIT",
      weight: 0.7,
      status: "ACTIVE",
      abcClass: "C",
      xyzClass: "Y",
    },
    {
      sku: "SKU-6290",
      name: "Lubrication Pump Station",
      description:
        "Automatic centralized lubrication pump, 2L reservoir, 24V DC, programmable timer",
      category: "Lubrication",
      subcategory: "Pump Stations",
      unitCost: 360.0,
      unitPrice: 689.99,
      unitOfMeasure: "EA",
      weight: 8.5,
      status: "ACTIVE",
      abcClass: "A",
      xyzClass: "Z",
    },
  ];

  const products = await Promise.all(
    productsData.map((p) =>
      prisma.product.create({
        data: {
          ...p,
          organizationId: org.id,
        },
      })
    )
  );

  // -------------------------------------------------------------------------
  // 6. Inventory Records — one per product per warehouse (60 total)
  // -------------------------------------------------------------------------
  console.log("  Creating inventory records (60)...");

  const inventoryBatch: Array<{
    productId: string;
    warehouseId: string;
    quantityOnHand: number;
    quantityReserved: number;
    quantityAvailable: number;
    reorderPoint: number;
    safetyStock: number;
    maxStock: number;
    daysOfSupply: number;
    lastCountDate: Date;
    organizationId: string;
  }> = [];

  for (const product of products) {
    for (const warehouse of warehouses) {
      const onHand = randInt(50, 800);
      const reserved = randInt(0, Math.floor(onHand * 0.3));
      const available = onHand - reserved;
      const reorderPoint = randInt(20, 100);
      const safetyStock = Math.floor(reorderPoint * 0.5);
      const maxStock = randInt(500, 1500);
      const daysOfSupply = randFloat(5, 90);

      inventoryBatch.push({
        productId: product.id,
        warehouseId: warehouse.id,
        quantityOnHand: onHand,
        quantityReserved: reserved,
        quantityAvailable: available,
        reorderPoint,
        safetyStock,
        maxStock,
        daysOfSupply,
        lastCountDate: daysAgo(randInt(1, 30)),
        organizationId: org.id,
      });
    }
  }

  await prisma.inventoryRecord.createMany({ data: inventoryBatch });

  // -------------------------------------------------------------------------
  // 7. Sales Records — 6 months of daily data for top 10 products (~1800)
  // -------------------------------------------------------------------------
  console.log("  Creating sales records (~3600)...");

  const topProducts = products.slice(0, 10);
  const channels = ["Direct", "Marketplace", "Wholesale", "OEM"];
  const salesBatch: Array<{
    productId: string;
    saleDate: Date;
    quantity: number;
    revenue: number;
    channel: string;
    customerId: string;
    organizationId: string;
  }> = [];

  // 6 months = ~180 days
  for (let dayOffset = 180; dayOffset >= 0; dayOffset--) {
    const saleDate = daysAgo(dayOffset);
    const isWeekend = saleDate.getDay() === 0 || saleDate.getDay() === 6;

    for (const product of topProducts) {
      // Skip some days randomly for variety
      if (isWeekend && Math.random() < 0.4) continue;
      if (Math.random() < 0.1) continue;

      const pData = productsData.find((p) => p.sku === product.sku)!;
      const qty = randInt(1, isWeekend ? 15 : 30);
      const revenue = parseFloat((qty * pData.unitPrice).toFixed(2));

      salesBatch.push({
        productId: product.id,
        saleDate,
        quantity: qty,
        revenue,
        channel: pick(channels),
        customerId: `CUST-${randInt(1000, 9999)}`,
        organizationId: org.id,
      });
    }

    // Also sprinkle some sales for remaining products
    for (const product of products.slice(10)) {
      if (Math.random() < 0.6) continue; // less frequent sales
      const pData = productsData.find((p) => p.sku === product.sku)!;
      const qty = randInt(1, 10);
      const revenue = parseFloat((qty * pData.unitPrice).toFixed(2));

      salesBatch.push({
        productId: product.id,
        saleDate,
        quantity: qty,
        revenue,
        channel: pick(channels),
        customerId: `CUST-${randInt(1000, 9999)}`,
        organizationId: org.id,
      });
    }
  }

  // Insert in chunks to avoid overwhelming Prisma
  const CHUNK_SIZE = 500;
  for (let i = 0; i < salesBatch.length; i += CHUNK_SIZE) {
    await prisma.salesRecord.createMany({
      data: salesBatch.slice(i, i + CHUNK_SIZE),
    });
  }
  console.log(`    Inserted ${salesBatch.length} sales records`);

  // -------------------------------------------------------------------------
  // 8. Forecast Records — next 3 months, monthly, per product
  // -------------------------------------------------------------------------
  console.log("  Creating forecast records...");

  const forecastBatch: Array<{
    productId: string;
    forecastDate: Date;
    periodType: "MONTHLY";
    forecastedDemand: number;
    confidenceUpper: number;
    confidenceLower: number;
    forecastAccuracy: number;
    model: string;
    organizationId: string;
  }> = [];

  const forecastModels = [
    "ARIMA(2,1,1)",
    "Prophet",
    "ETS(A,A,N)",
    "LSTM-v3",
    "Holt-Winters",
  ];

  for (const product of products) {
    for (let m = 1; m <= 3; m++) {
      const demand = randFloat(80, 600);
      const margin = demand * randFloat(0.08, 0.2);

      forecastBatch.push({
        productId: product.id,
        forecastDate: monthDate(m),
        periodType: "MONTHLY",
        forecastedDemand: demand,
        confidenceUpper: parseFloat((demand + margin).toFixed(2)),
        confidenceLower: parseFloat(
          (demand - margin > 0 ? demand - margin : 0).toFixed(2)
        ),
        forecastAccuracy: randFloat(82, 98),
        model: pick(forecastModels),
        organizationId: org.id,
      });
    }
  }

  await prisma.forecastRecord.createMany({ data: forecastBatch });

  // -------------------------------------------------------------------------
  // 9. Supplier Metrics — 6 months of monthly metrics per supplier
  // -------------------------------------------------------------------------
  console.log("  Creating supplier metrics...");

  const metricsBatch: Array<{
    supplierId: string;
    period: Date;
    onTimeRate: number;
    avgLeadTimeDays: number;
    qualityScore: number;
    responseTimeHours: number;
    organizationId: string;
  }> = [];

  for (const supplier of suppliers) {
    const sData = suppliersData.find((s) => s.code === supplier.code)!;
    for (let m = -5; m <= 0; m++) {
      metricsBatch.push({
        supplierId: supplier.id,
        period: monthDate(m),
        onTimeRate: randFloat(
          Math.max(sData.onTimeRate - 5, 70),
          Math.min(sData.onTimeRate + 3, 100)
        ),
        avgLeadTimeDays: randFloat(
          Math.max(sData.avgLeadTimeDays - 3, 3),
          sData.avgLeadTimeDays + 4
        ),
        qualityScore: randFloat(
          Math.max(sData.qualityScore - 4, 70),
          Math.min(sData.qualityScore + 2, 100)
        ),
        responseTimeHours: randFloat(2, 48),
        organizationId: org.id,
      });
    }
  }

  await prisma.supplierMetric.createMany({ data: metricsBatch });

  // -------------------------------------------------------------------------
  // 10. Alerts (10)
  // -------------------------------------------------------------------------
  console.log("  Creating alerts...");

  const alertsData: Array<{
    type: "STOCKOUT" | "SUPPLIER_DELAY" | "FORECAST_DRIFT" | "EXPIRATION" | "CAPACITY" | "ANOMALY" | "SYSTEM";
    severity: "CRITICAL" | "WARNING" | "INFO";
    title: string;
    message: string;
    productId?: string;
    supplierId?: string;
    warehouseId?: string;
    status: "ACTIVE" | "ACKNOWLEDGED" | "RESOLVED";
    resolvedAt?: Date;
    resolvedById?: string;
  }> = [
    {
      type: "STOCKOUT",
      severity: "CRITICAL",
      title: "Stockout Risk: Industrial Bearing Kit",
      message:
        "SKU-1024 in Dallas warehouse has 12 units remaining with 45 units on backorder. Estimated stockout in 2 days at current demand rate.",
      productId: products[0].id,
      warehouseId: dallas.id,
      status: "ACTIVE",
    },
    {
      type: "SUPPLIER_DELAY",
      severity: "WARNING",
      title: "Delayed Shipment: EuroSource GmbH",
      message:
        "PO-2024-042 from EuroSource GmbH is 5 days past expected delivery date. Supplier reports customs delay in Frankfurt.",
      supplierId: suppliers[6].id,
      status: "ACTIVE",
    },
    {
      type: "FORECAST_DRIFT",
      severity: "WARNING",
      title: "Forecast Accuracy Drop: Hydraulic Pump Assembly",
      message:
        "SKU-0892 actual demand exceeded forecast by 34% this month. Model recalibration recommended.",
      productId: products[1].id,
      status: "ACTIVE",
    },
    {
      type: "CAPACITY",
      severity: "WARNING",
      title: "Dallas Warehouse Near Capacity",
      message:
        "Dallas Distribution Center is at 72.5% utilization. Projected to reach 85% within 3 weeks based on inbound PO schedule.",
      warehouseId: dallas.id,
      status: "ACKNOWLEDGED",
    },
    {
      type: "ANOMALY",
      severity: "INFO",
      title: "Unusual Sales Pattern: Thermal Sensor Array",
      message:
        "SKU-4521 saw a 280% spike in orders from the OEM channel this week. Investigate potential bulk purchase or data entry error.",
      productId: products[5].id,
      status: "ACTIVE",
    },
    {
      type: "STOCKOUT",
      severity: "CRITICAL",
      title: "Below Safety Stock: Pneumatic Actuator",
      message:
        "SKU-2291 in Columbus warehouse is at 8 units, below safety stock of 25. Replenishment PO required immediately.",
      productId: products[7].id,
      warehouseId: columbus.id,
      status: "ACTIVE",
    },
    {
      type: "SUPPLIER_DELAY",
      severity: "INFO",
      title: "Minor Delay: QuickShip Logistics",
      message:
        "Shipment from QuickShip Logistics tracking shows 1-day delay due to weather. Expected tomorrow.",
      supplierId: suppliers[7].id,
      status: "ACKNOWLEDGED",
    },
    {
      type: "SYSTEM",
      severity: "INFO",
      title: "Forecast Models Updated",
      message:
        "Automated monthly recalibration completed for all 20 SKUs. Average accuracy improved from 89.2% to 91.7%.",
      status: "RESOLVED",
      resolvedAt: daysAgo(2),
      resolvedById: connor.id,
    },
    {
      type: "EXPIRATION",
      severity: "WARNING",
      title: "Expiring Stock: Carbon Filter Module",
      message:
        "42 units of SKU-1877 (Lot CF-2024-11) in Reno warehouse expire within 60 days. Consider promotional pricing.",
      productId: products[4].id,
      warehouseId: reno.id,
      status: "ACTIVE",
    },
    {
      type: "FORECAST_DRIFT",
      severity: "CRITICAL",
      title: "Demand Surge: Circuit Board Module",
      message:
        "SKU-9902 demand up 150% week-over-week. Multiple large OEM orders detected. Current stock covers only 8 days of supply.",
      productId: products[9].id,
      status: "ACTIVE",
    },
  ];

  for (const alert of alertsData) {
    await prisma.alert.create({
      data: {
        ...alert,
        organizationId: org.id,
      },
    });
  }

  // -------------------------------------------------------------------------
  // 11. Purchase Orders (8)
  // -------------------------------------------------------------------------
  console.log("  Creating purchase orders...");

  const poData: Array<{
    poNumber: string;
    supplierIndex: number;
    status: "DRAFT" | "PENDING_APPROVAL" | "APPROVED" | "SENT" | "PARTIALLY_RECEIVED" | "RECEIVED" | "CANCELLED";
    totalValue: number;
    orderDate: Date;
    expectedDeliveryDate: Date;
    actualDeliveryDate?: Date;
    priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    notes: string;
    createdById: string;
    items: Array<{ productIndex: number; quantity: number; unitCost: number }>;
  }> = [
    {
      poNumber: "PO-2026-001",
      supplierIndex: 0,
      status: "RECEIVED",
      totalValue: 13650.0,
      orderDate: daysAgo(45),
      expectedDeliveryDate: daysAgo(37),
      actualDeliveryDate: daysAgo(36),
      priority: "MEDIUM",
      notes: "Routine restock — bearing kits and seal kits",
      createdById: connor.id,
      items: [
        { productIndex: 0, quantity: 200, unitCost: 45.5 },
        { productIndex: 6, quantity: 150, unitCost: 28.5 },
      ],
    },
    {
      poNumber: "PO-2026-002",
      supplierIndex: 1,
      status: "SENT",
      totalValue: 24000.0,
      orderDate: daysAgo(20),
      expectedDeliveryDate: daysAgo(10),
      priority: "HIGH",
      notes: "Precision components for Q2 production ramp-up",
      createdById: sarah.id,
      items: [
        { productIndex: 2, quantity: 100, unitCost: 78.25 },
        { productIndex: 10, quantity: 80, unitCost: 125.0 },
        { productIndex: 7, quantity: 60, unitCost: 95.0 },
      ],
    },
    {
      poNumber: "PO-2026-003",
      supplierIndex: 2,
      status: "PARTIALLY_RECEIVED",
      totalValue: 9600.0,
      orderDate: daysAgo(30),
      expectedDeliveryDate: daysAgo(19),
      priority: "MEDIUM",
      notes: "Flange connectors and couplings — partial shipment received",
      createdById: mike.id,
      items: [
        { productIndex: 3, quantity: 300, unitCost: 22.75 },
        { productIndex: 8, quantity: 200, unitCost: 15.75 },
      ],
    },
    {
      poNumber: "PO-2026-004",
      supplierIndex: 3,
      status: "APPROVED",
      totalValue: 18900.0,
      orderDate: daysAgo(10),
      expectedDeliveryDate: daysFromNow(4),
      priority: "HIGH",
      notes: "Critical restock — thermal sensors and circuit boards running low",
      createdById: connor.id,
      items: [
        { productIndex: 5, quantity: 30, unitCost: 185.0 },
        { productIndex: 9, quantity: 50, unitCost: 210.0 },
      ],
    },
    {
      poNumber: "PO-2026-005",
      supplierIndex: 4,
      status: "SENT",
      totalValue: 14400.0,
      orderDate: daysAgo(25),
      expectedDeliveryDate: daysAgo(7),
      priority: "MEDIUM",
      notes: "Hydraulic pump assembly bulk order for Columbus warehouse",
      createdById: sarah.id,
      items: [
        { productIndex: 1, quantity: 40, unitCost: 320.0 },
        { productIndex: 13, quantity: 20, unitCost: 62.0 },
      ],
    },
    {
      poNumber: "PO-2026-006",
      supplierIndex: 5,
      status: "PENDING_APPROVAL",
      totalValue: 7250.0,
      orderDate: daysAgo(3),
      expectedDeliveryDate: daysFromNow(12),
      priority: "LOW",
      notes: "Welding wire replenishment for Reno facility",
      createdById: emily.id,
      items: [
        { productIndex: 12, quantity: 100, unitCost: 38.0 },
        { productIndex: 17, quantity: 150, unitCost: 12.0 },
      ],
    },
    {
      poNumber: "PO-2026-007",
      supplierIndex: 6,
      status: "DRAFT",
      totalValue: 31200.0,
      orderDate: daysAgo(1),
      expectedDeliveryDate: daysFromNow(21),
      priority: "MEDIUM",
      notes: "EuroSource gear reducers and motor drives — pending supplier probation review",
      createdById: mike.id,
      items: [
        { productIndex: 15, quantity: 40, unitCost: 275.0 },
        { productIndex: 11, quantity: 25, unitCost: 445.0 },
        { productIndex: 19, quantity: 15, unitCost: 360.0 },
      ],
    },
    {
      poNumber: "PO-2026-008",
      supplierIndex: 0,
      status: "SENT",
      totalValue: 5950.0,
      orderDate: daysAgo(8),
      expectedDeliveryDate: daysFromNow(0),
      priority: "CRITICAL",
      notes: "Emergency restock — bearing kits critically low across all warehouses",
      createdById: connor.id,
      items: [
        { productIndex: 0, quantity: 100, unitCost: 45.5 },
        { productIndex: 6, quantity: 50, unitCost: 28.5 },
      ],
    },
  ];

  for (const po of poData) {
    const totalCostCalc = po.items.reduce(
      (sum, item) => sum + item.quantity * item.unitCost,
      0
    );

    await prisma.purchaseOrder.create({
      data: {
        poNumber: po.poNumber,
        supplierId: suppliers[po.supplierIndex].id,
        status: po.status,
        totalValue: totalCostCalc,
        currency: "USD",
        orderDate: po.orderDate,
        expectedDeliveryDate: po.expectedDeliveryDate,
        actualDeliveryDate: po.actualDeliveryDate ?? null,
        priority: po.priority,
        notes: po.notes,
        createdById: po.createdById,
        organizationId: org.id,
        items: {
          create: po.items.map((item) => ({
            productId: products[item.productIndex].id,
            quantity: item.quantity,
            unitCost: item.unitCost,
            totalCost: parseFloat((item.quantity * item.unitCost).toFixed(2)),
            quantityReceived:
              po.status === "RECEIVED"
                ? item.quantity
                : po.status === "PARTIALLY_RECEIVED"
                  ? Math.floor(item.quantity * 0.6)
                  : 0,
          })),
        },
      },
    });
  }

  // -------------------------------------------------------------------------
  // 12. Import Jobs (6)
  // -------------------------------------------------------------------------
  console.log("  Creating import jobs...");

  const importJobsData: Array<{
    fileName: string;
    fileSize: number;
    dataType: "PRODUCT_CATALOG" | "SALES_HISTORY" | "INVENTORY_LEVELS" | "SUPPLIER_DATA";
    status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
    totalRecords: number;
    processedRecords: number;
    errorCount: number;
    errors: Prisma.InputJsonValue | typeof Prisma.JsonNull;
    createdById: string;
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date;
  }> = [
    {
      fileName: "product_catalog_2026_q1.csv",
      fileSize: 245_760,
      dataType: "PRODUCT_CATALOG",
      status: "COMPLETED",
      totalRecords: 520,
      processedRecords: 520,
      errorCount: 0,
      errors: Prisma.JsonNull,
      createdById: connor.id,
      startedAt: daysAgo(60),
      completedAt: daysAgo(60),
      createdAt: daysAgo(60),
    },
    {
      fileName: "sales_history_oct_mar.xlsx",
      fileSize: 1_843_200,
      dataType: "SALES_HISTORY",
      status: "COMPLETED",
      totalRecords: 12480,
      processedRecords: 12473,
      errorCount: 7,
      errors: [
        { row: 3421, error: "Invalid date format" },
        { row: 5890, error: "Missing product SKU" },
        { row: 8901, error: "Negative quantity" },
      ],
      createdById: sarah.id,
      startedAt: daysAgo(45),
      completedAt: daysAgo(45),
      createdAt: daysAgo(45),
    },
    {
      fileName: "inventory_snapshot_mar.csv",
      fileSize: 98_304,
      dataType: "INVENTORY_LEVELS",
      status: "COMPLETED",
      totalRecords: 180,
      processedRecords: 180,
      errorCount: 0,
      errors: Prisma.JsonNull,
      createdById: mike.id,
      startedAt: daysAgo(30),
      completedAt: daysAgo(30),
      createdAt: daysAgo(30),
    },
    {
      fileName: "supplier_scorecard_q1.csv",
      fileSize: 45_056,
      dataType: "SUPPLIER_DATA",
      status: "COMPLETED",
      totalRecords: 48,
      processedRecords: 48,
      errorCount: 0,
      errors: Prisma.JsonNull,
      createdById: connor.id,
      startedAt: daysAgo(15),
      completedAt: daysAgo(15),
      createdAt: daysAgo(15),
    },
    {
      fileName: "inventory_update_apr.csv",
      fileSize: 102_400,
      dataType: "INVENTORY_LEVELS",
      status: "PROCESSING",
      totalRecords: 195,
      processedRecords: 142,
      errorCount: 2,
      errors: [
        { row: 88, error: "Unknown warehouse code WH-04" },
        { row: 130, error: "Quantity exceeds max stock limit" },
      ],
      createdById: emily.id,
      startedAt: new Date(),
      completedAt: null,
      createdAt: new Date(),
    },
    {
      fileName: "sales_data_corrupted.xlsx",
      fileSize: 2_457_600,
      dataType: "SALES_HISTORY",
      status: "FAILED",
      totalRecords: 0,
      processedRecords: 0,
      errorCount: 1,
      errors: [
        {
          error:
            "File appears to be corrupted — unable to parse worksheet headers",
        },
      ],
      createdById: sarah.id,
      startedAt: daysAgo(5),
      completedAt: daysAgo(5),
      createdAt: daysAgo(5),
    },
  ];

  for (const job of importJobsData) {
    await prisma.importJob.create({
      data: {
        ...job,
        organizationId: org.id,
      },
    });
  }

  // -------------------------------------------------------------------------
  // 13. Promotions
  // -------------------------------------------------------------------------
  console.log("  Creating promotions...");

  await prisma.promotion.createMany({
    data: [
      {
        name: "Spring Clearance — Filtration",
        description:
          "20% off all carbon filter modules to clear aging inventory before summer shutdown season",
        startDate: daysAgo(14),
        endDate: daysFromNow(16),
        expectedLift: 1.35,
        actualLift: 1.28,
        status: "ACTIVE",
        affectedSkuCount: 3,
        revenueImpact: 12500.0,
        organizationId: org.id,
      },
      {
        name: "Q2 Volume Bundle — Hydraulics",
        description:
          "Buy 10+ hydraulic pump assemblies, get 15% off + free seal kits",
        startDate: daysFromNow(5),
        endDate: daysFromNow(35),
        expectedLift: 1.5,
        status: "UPCOMING",
        affectedSkuCount: 4,
        organizationId: org.id,
      },
      {
        name: "End of Line — Conveyor Belts",
        description:
          "Clearing remaining PVC conveyor belt inventory at 30% discount before model refresh",
        startDate: daysAgo(45),
        endDate: daysAgo(15),
        expectedLift: 2.0,
        actualLift: 1.85,
        status: "COMPLETED",
        affectedSkuCount: 1,
        revenueImpact: 8700.0,
        organizationId: org.id,
      },
    ],
  });

  // -------------------------------------------------------------------------
  // Done
  // -------------------------------------------------------------------------
  console.log("\n==> Seed complete!");
  console.log(`    Organization: ${org.name} (${org.slug})`);
  console.log(`    Users:        ${users.length}`);
  console.log(`    Warehouses:   ${warehouses.length}`);
  console.log(`    Suppliers:    ${suppliers.length}`);
  console.log(`    Products:     ${products.length}`);
  console.log(`    Inventory:    ${inventoryBatch.length} records`);
  console.log(`    Sales:        ${salesBatch.length} records`);
  console.log(`    Forecasts:    ${forecastBatch.length} records`);
  console.log(`    Metrics:      ${metricsBatch.length} records`);
  console.log(`    Alerts:       ${alertsData.length}`);
  console.log(`    POs:          ${poData.length}`);
  console.log(`    Import Jobs:  ${importJobsData.length}`);
  console.log(`    Promotions:   3`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
