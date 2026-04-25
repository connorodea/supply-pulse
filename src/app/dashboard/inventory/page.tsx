'use client';

import { useState } from 'react';
import {
  BarChart3,
  Download,
  ChevronDown,
  Clock,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Package,
  DollarSign,
  CalendarClock,
  Skull,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const warehouses = [
  'All Warehouses',
  'Dallas, TX',
  'Columbus, OH',
  'Reno, NV',
  'Charlotte, NC',
];

const kpiCards = [
  {
    label: 'Total Inventory Value',
    value: '$12.4M',
    sub: '+3.2% from last month',
    trend: 'up' as const,
    icon: DollarSign,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
  },
  {
    label: 'Carrying Cost',
    value: '$1.86M/yr',
    sub: '15% of inventory value',
    trend: 'neutral' as const,
    icon: Package,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
  {
    label: 'Dead Stock Value',
    value: '$620K',
    sub: '5% of total inventory',
    trend: 'down' as const,
    icon: Skull,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
  },
  {
    label: 'Days of Supply',
    value: '45 days',
    sub: 'Target: 30-60 days',
    trend: 'neutral' as const,
    icon: CalendarClock,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
  },
];

const classificationMatrix = [
  [
    { row: 'A', col: 'X', skus: 1247, pct: 42 },
    { row: 'A', col: 'Y', skus: 834, pct: 15 },
    { row: 'A', col: 'Z', skus: 312, pct: 4 },
  ],
  [
    { row: 'B', col: 'X', skus: 2103, pct: 18 },
    { row: 'B', col: 'Y', skus: 1567, pct: 7 },
    { row: 'B', col: 'Z', skus: 892, pct: 3 },
  ],
  [
    { row: 'C', col: 'X', skus: 3421, pct: 8 },
    { row: 'C', col: 'Y', skus: 1234, pct: 2 },
    { row: 'C', col: 'Z', skus: 2237, pct: 1 },
  ],
];

const rowLabels = [
  { key: 'A', label: 'A — High Value' },
  { key: 'B', label: 'B — Medium Value' },
  { key: 'C', label: 'C — Low Value' },
];

const colLabels = [
  { key: 'X', label: 'X — Stable Demand' },
  { key: 'Y', label: 'Y — Variable Demand' },
  { key: 'Z', label: 'Z — Erratic Demand' },
];

const stockHealthData = [
  { name: 'Healthy Stock', value: 65, color: '#10B981' },
  { name: 'Overstock', value: 20, color: '#F59E0B' },
  { name: 'Low Stock', value: 10, color: '#3B82F6' },
  { name: 'Dead Stock', value: 5, color: '#EF4444' },
];

const expirationItems = [
  {
    lot: 'LOT-2847',
    product: 'Medical Gloves (Box/100)',
    days: 14,
    units: 2400,
    severity: 'red' as const,
  },
  {
    lot: 'LOT-1933',
    product: 'Antiseptic Solution 500mL',
    days: 28,
    units: 890,
    severity: 'amber' as const,
  },
  {
    lot: 'LOT-3102',
    product: 'Dental Composite Kit',
    days: 45,
    units: 340,
    severity: 'amber' as const,
  },
  {
    lot: 'LOT-2561',
    product: 'Surgical Tape Roll',
    days: 60,
    units: 1200,
    severity: 'yellow' as const,
  },
  {
    lot: 'LOT-4087',
    product: 'Saline Solution 1L',
    days: 90,
    units: 3100,
    severity: 'green' as const,
  },
];

const optimizationData = [
  {
    sku: 'SKU-4821',
    product: 'Nitrile Exam Gloves (L)',
    classification: 'AX',
    currentStock: 18500,
    optimalStock: 12000,
    action: 'Reduce' as const,
    savings: '$32,500',
  },
  {
    sku: 'SKU-1093',
    product: 'Sterile Gauze Pads 4x4',
    classification: 'AY',
    currentStock: 4200,
    optimalStock: 7500,
    action: 'Reorder' as const,
    savings: '-',
  },
  {
    sku: 'SKU-7734',
    product: 'Disposable Syringes 10mL',
    classification: 'BX',
    currentStock: 22000,
    optimalStock: 14000,
    action: 'Reduce' as const,
    savings: '$18,200',
  },
  {
    sku: 'SKU-5562',
    product: 'Alcohol Prep Pads',
    classification: 'CZ',
    currentStock: 8400,
    optimalStock: 0,
    action: 'Liquidate' as const,
    savings: '$4,800',
  },
  {
    sku: 'SKU-3301',
    product: 'Surgical Masks (Box/50)',
    classification: 'AX',
    currentStock: 3100,
    optimalStock: 8000,
    action: 'Reorder' as const,
    savings: '-',
  },
  {
    sku: 'SKU-9918',
    product: 'Latex-Free Tourniquets',
    classification: 'BY',
    currentStock: 14200,
    optimalStock: 9000,
    action: 'Reduce' as const,
    savings: '$12,100',
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function cellOpacity(pct: number): string {
  if (pct >= 40) return 'bg-emerald-500/90';
  if (pct >= 15) return 'bg-emerald-500/60';
  if (pct >= 7) return 'bg-emerald-500/40';
  if (pct >= 3) return 'bg-emerald-500/25';
  return 'bg-emerald-500/12';
}

function severityBadge(severity: 'red' | 'amber' | 'yellow' | 'green') {
  const map = {
    red: 'bg-red-500/15 text-red-400 ring-red-500/30',
    amber: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    yellow: 'bg-yellow-500/15 text-yellow-300 ring-yellow-500/30',
    green: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  };
  const label = {
    red: 'Critical',
    amber: 'Warning',
    yellow: 'Watch',
    green: 'Safe',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${map[severity]}`}
    >
      {label[severity]}
    </span>
  );
}

function actionBadge(action: 'Reduce' | 'Reorder' | 'Liquidate') {
  const map = {
    Reduce: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    Reorder: 'bg-blue-500/15 text-blue-400 ring-blue-500/30',
    Liquidate: 'bg-red-500/15 text-red-400 ring-red-500/30',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${map[action]}`}
    >
      {action}
    </span>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="rounded-lg border border-white/10 bg-[#1E293B] px-3 py-2 shadow-xl">
      <p className="text-sm font-medium text-slate-200">{d.name}</p>
      <p className="text-xs text-slate-400">{d.value}% of inventory</p>
    </div>
  );
}

function CustomLegend({ payload }: any) {
  if (!payload) return null;
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
      {payload.map((entry: any) => (
        <div key={entry.value} className="flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs text-slate-400">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function InventoryAnalyticsPage() {
  const [warehouse, setWarehouse] = useState(warehouses[0]);
  const [whDropdownOpen, setWhDropdownOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B1120] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* ---- Header -------------------------------------------------- */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                <BarChart3 className="h-5 w-5 text-blue-400" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
                Inventory Analytics
              </h1>
            </div>
            <p className="pl-[52px] text-sm text-slate-400">
              Real-time visibility into stock health, classification, and
              optimization opportunities
            </p>
          </div>

          <div className="flex items-center gap-3 self-start">
            {/* Warehouse dropdown */}
            <div className="relative">
              <button
                onClick={() => setWhDropdownOpen(!whDropdownOpen)}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#1E293B] px-4 py-2 text-sm text-slate-300 transition-colors hover:border-white/20 hover:text-white"
              >
                {warehouse}
                <ChevronDown className="h-4 w-4 text-slate-500" />
              </button>
              {whDropdownOpen && (
                <div className="absolute right-0 z-20 mt-1 w-48 rounded-lg border border-white/10 bg-[#1E293B] py-1 shadow-xl">
                  {warehouses.map((wh) => (
                    <button
                      key={wh}
                      onClick={() => {
                        setWarehouse(wh);
                        setWhDropdownOpen(false);
                      }}
                      className={`block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-white/5 ${
                        warehouse === wh
                          ? 'text-blue-400'
                          : 'text-slate-300'
                      }`}
                    >
                      {wh}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#1E293B] px-4 py-2 text-sm text-slate-300 transition-colors hover:border-white/20 hover:text-white">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        {/* ---- KPI Cards ----------------------------------------------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {kpi.label}
                  </span>
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${kpi.bgColor}`}
                  >
                    <Icon className={`h-4 w-4 ${kpi.color}`} />
                  </div>
                </div>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
                  {kpi.value}
                </p>
                <div className="mt-1 flex items-center gap-1.5">
                  {kpi.trend === 'up' && (
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  )}
                  {kpi.trend === 'down' && (
                    <ArrowDownRight className="h-3.5 w-3.5 text-red-400" />
                  )}
                  <span
                    className={`text-xs ${
                      kpi.trend === 'down'
                        ? 'text-red-400'
                        : 'text-slate-500'
                    }`}
                  >
                    {kpi.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ---- ABC-XYZ Classification Matrix --------------------------- */}
        <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-100">
                ABC-XYZ Classification Matrix
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Value contribution vs. demand predictability across 13,847 SKUs
              </p>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-6 rounded bg-emerald-500/90" />
                <span className="text-xs text-slate-500">High value</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-6 rounded bg-emerald-500/25" />
                <span className="text-xs text-slate-500">Low value</span>
              </div>
            </div>
          </div>

          {/* Column headers */}
          <div className="grid grid-cols-[140px_1fr_1fr_1fr] gap-3">
            <div /> {/* Empty corner cell */}
            {colLabels.map((col) => (
              <div
                key={col.key}
                className="pb-2 text-center text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                {col.label}
              </div>
            ))}

            {/* Rows */}
            {classificationMatrix.map((row, ri) => (
              <>
                <div
                  key={`label-${rowLabels[ri].key}`}
                  className="flex items-center text-xs font-medium uppercase tracking-wider text-slate-500"
                >
                  {rowLabels[ri].label}
                </div>
                {row.map((cell) => (
                  <div
                    key={`${cell.row}${cell.col}`}
                    className={`group/cell flex flex-col items-center justify-center rounded-xl px-4 py-6 transition-all hover:scale-[1.02] hover:ring-1 hover:ring-white/20 ${cellOpacity(cell.pct)}`}
                  >
                    <span className="text-2xl font-bold text-white">
                      {cell.skus.toLocaleString()}
                    </span>
                    <span className="text-xs text-white/70">SKUs</span>
                    <span className="mt-2 rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-semibold text-white">
                      {cell.pct}% of value
                    </span>
                  </div>
                ))}
              </>
            ))}
          </div>
        </section>

        {/* ---- Two-Column: Health + Expiration ------------------------- */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Stock Health Donut */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <h2 className="text-lg font-semibold text-slate-100">
              Stock Health Distribution
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Current inventory breakdown by health status
            </p>
            <div className="mt-4 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stockHealthData}
                    cx="50%"
                    cy="45%"
                    innerRadius={70}
                    outerRadius={100}
                    dataKey="value"
                    strokeWidth={0}
                    paddingAngle={3}
                  >
                    {stockHealthData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend content={<CustomLegend />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Expiration Risk */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-semibold text-slate-100">
                Expiration Risk
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Lots approaching expiration requiring attention
            </p>

            <div className="mt-5 space-y-3">
              {expirationItems.map((item) => (
                <div
                  key={item.lot}
                  className="flex items-start justify-between gap-4 rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/10"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-400">
                        {item.lot}
                      </span>
                      {severityBadge(item.severity)}
                    </div>
                    <p className="mt-1 truncate text-sm font-medium text-slate-200">
                      {item.product}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.units.toLocaleString()} units in stock
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p
                      className={`text-sm font-semibold ${
                        item.days <= 14
                          ? 'text-red-400'
                          : item.days <= 45
                            ? 'text-amber-400'
                            : 'text-slate-300'
                      }`}
                    >
                      {item.days} days
                    </p>
                    <p className="text-xs text-slate-500">until expiration</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ---- Optimization Table -------------------------------------- */}
        <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
          <div className="mb-5 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-lg font-semibold text-slate-100">
                Inventory Optimization Opportunities
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                AI-identified actions to reduce carrying cost and improve
                availability
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {[
                    'SKU',
                    'Product',
                    'Classification',
                    'Current Stock',
                    'Optimal Stock',
                    'Action',
                    'Potential Savings',
                  ].map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-4 pb-3 text-xs font-medium uppercase tracking-wider text-slate-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {optimizationData.map((row) => (
                  <tr
                    key={row.sku}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-400">
                      {row.sku}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-slate-200">
                      {row.product}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs font-medium text-slate-300 ring-1 ring-inset ring-white/10">
                        {row.classification}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-300">
                      {row.currentStock.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-300">
                      {row.optimalStock.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">{actionBadge(row.action)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm font-medium">
                      {row.savings === '-' ? (
                        <span className="text-slate-500">--</span>
                      ) : (
                        <span className="text-emerald-400">{row.savings}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
