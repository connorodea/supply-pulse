'use client';

import { useState } from 'react';
import {
  RefreshCw,
  TrendingDown,
  Clock,
  Target,
  DollarSign,
  ShoppingCart,
  CheckCircle,
  Pencil,
  Eye,
  ArrowUpRight,
  Package,
  Truck,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type POStatus = 'Ready to Send' | 'Under Review' | 'Draft';
type POPriority = 'High' | 'Medium' | 'Low';

interface PurchaseOrder {
  po: string;
  supplier: string;
  items: number;
  value: number;
  priority: POPriority;
  shipBy: string;
  status: POStatus;
}

const purchaseOrders: PurchaseOrder[] = [
  { po: 'PO-2026-0847', supplier: 'GlobalParts Manufacturing', items: 34, value: 42300, priority: 'High', shipBy: 'Apr 28', status: 'Ready to Send' },
  { po: 'PO-2026-0848', supplier: 'Precision Components', items: 12, value: 28750, priority: 'High', shipBy: 'Apr 29', status: 'Ready to Send' },
  { po: 'PO-2026-0849', supplier: 'Atlas Industrial', items: 56, value: 67200, priority: 'Medium', shipBy: 'May 2', status: 'Under Review' },
  { po: 'PO-2026-0850', supplier: 'CoreTech Materials', items: 8, value: 15400, priority: 'Medium', shipBy: 'May 3', status: 'Under Review' },
  { po: 'PO-2026-0851', supplier: 'Pacific Rim', items: 22, value: 31800, priority: 'Medium', shipBy: 'May 5', status: 'Under Review' },
  { po: 'PO-2026-0852', supplier: 'MidWest Metal', items: 41, value: 54100, priority: 'Low', shipBy: 'May 8', status: 'Draft' },
  { po: 'PO-2026-0853', supplier: 'EuroSource GmbH', items: 15, value: 22600, priority: 'Low', shipBy: 'May 10', status: 'Draft' },
  { po: 'PO-2026-0854', supplier: 'QuickShip Logistics', items: 29, value: 38900, priority: 'Low', shipBy: 'May 12', status: 'Draft' },
];

const reorderData = [
  { day: 'Day 1', stock: 4200, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 5', stock: 3800, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 10', stock: 3200, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 15', stock: 2700, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 20', stock: 2300, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 25', stock: 2000, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 30', stock: 1700, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 35', stock: 1400, reorderPoint: 1800, safetyStock: 800 },
  { day: 'Day 40', stock: 1100, reorderPoint: 1800, safetyStock: 800 },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const priorityStyles: Record<POPriority, string> = {
  High: 'bg-red-500/15 text-red-400 ring-red-500/30',
  Medium: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
  Low: 'bg-slate-500/15 text-slate-400 ring-slate-500/30',
};

const statusStyles: Record<POStatus, string> = {
  'Ready to Send': 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  'Under Review': 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
  Draft: 'bg-slate-500/15 text-slate-400 ring-slate-500/30',
};

function actionForStatus(status: POStatus) {
  if (status === 'Ready to Send') {
    return {
      label: 'Approve',
      icon: CheckCircle,
      className: 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 ring-emerald-500/30',
    };
  }
  if (status === 'Under Review') {
    return {
      label: 'Review',
      icon: Eye,
      className: 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25 ring-amber-500/30',
    };
  }
  return {
    label: 'Edit',
    icon: Pencil,
    className: 'bg-slate-500/15 text-slate-400 hover:bg-slate-500/25 ring-slate-500/30',
  };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function ReorderTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const stockEntry = payload.find((p: any) => p.dataKey === 'stock');
  return (
    <div className="rounded-lg border border-white/10 bg-[#1E293B] px-3 py-2 shadow-xl">
      <p className="mb-1 text-sm font-medium text-slate-200">{label}</p>
      {stockEntry && (
        <p className="text-xs text-slate-400">
          Stock Level:{' '}
          <span className="font-medium text-slate-300">
            {stockEntry.value.toLocaleString()} units
          </span>
        </p>
      )}
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

function ProgressBar({
  value,
  max,
  color,
}: {
  value: number;
  max: number;
  color: string;
}) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="h-2 w-full rounded-full bg-white/[0.06]">
      <div
        className={`h-2 rounded-full ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ReplenishmentPlanningPage() {
  return (
    <div className="min-h-screen bg-[#0B1120] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* ---- Header -------------------------------------------------- */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                <RefreshCw className="h-5 w-5 text-blue-400" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
                Replenishment Planning
              </h1>
            </div>
            <p className="pl-[52px] text-sm text-slate-400">
              Automated purchase order recommendations optimized for cost and
              service levels
            </p>
          </div>

          <div className="flex items-center gap-3 self-start">
            <button className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#1E293B] px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white">
              <Eye className="h-4 w-4" />
              Review Queue
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
              <ShoppingCart className="h-4 w-4" />
              Generate POs
            </button>
          </div>
        </div>

        {/* ---- KPI Cards ----------------------------------------------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Pending Orders */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Pending Orders
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                <Package className="h-4 w-4 text-blue-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              23 POs
            </p>
            <p className="mt-1 text-xs text-slate-500">$847K total value</p>
          </div>

          {/* Avg Lead Time */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Avg Lead Time
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10">
                <Clock className="h-4 w-4 text-violet-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              12.4 days
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <TrendingDown className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-xs text-emerald-400">-1.2 days</span>
              <span className="text-xs text-slate-500">improving</span>
            </div>
          </div>

          {/* Fill Rate Target */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Fill Rate Target
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                <Target className="h-4 w-4 text-emerald-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              98.5%
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-inset ring-emerald-500/30">
                On Target
              </span>
              <span className="text-xs text-slate-500">Current: 98.7%</span>
            </div>
          </div>

          {/* Cost Savings */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Cost Savings
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              $124K
            </p>
            <p className="mt-1 text-xs text-slate-500">
              This month from optimization
            </p>
          </div>
        </div>

        {/* ---- Recommended Purchase Orders Table ----------------------- */}
        <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-slate-100">
                Recommended Orders
              </h2>
              <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-xs font-medium text-blue-400 ring-1 ring-inset ring-blue-500/30">
                23 pending review
              </span>
            </div>
            <button className="flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300">
              View all
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {[
                    'PO #',
                    'Supplier',
                    'Items',
                    'Total Value',
                    'Priority',
                    'Ship By',
                    'Status',
                    'Action',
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
                {purchaseOrders.map((order) => {
                  const action = actionForStatus(order.status);
                  const ActionIcon = action.icon;
                  return (
                    <tr
                      key={order.po}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-sm font-medium text-blue-400">
                        {order.po}
                      </td>
                      <td className="px-4 py-3.5 text-sm font-medium text-slate-200">
                        {order.supplier}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-sm tabular-nums text-slate-300">
                        {order.items} items
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium tabular-nums text-slate-200">
                        ${order.value.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${priorityStyles[order.priority]}`}
                        >
                          {order.priority}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-sm text-slate-400">
                        {order.shipBy}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusStyles[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors ${action.className}`}
                        >
                          <ActionIcon className="h-3.5 w-3.5" />
                          {action.label}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- Two-Column: Reorder Analysis + Optimization Summary ----- */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Reorder Point Analysis */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-100">
                Reorder Point Analysis
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                SKU-1024 stock level projection vs. reorder thresholds
              </p>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={reorderData}
                  margin={{ top: 8, right: 16, bottom: 4, left: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="gradStock"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.2} />
                      <stop
                        offset="100%"
                        stopColor="#3B82F6"
                        stopOpacity={0}
                      />
                    </linearGradient>
                    <linearGradient
                      id="gradDanger"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#EF4444" stopOpacity={0.1} />
                      <stop
                        offset="100%"
                        stopColor="#EF4444"
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.04)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    dy={8}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    tickFormatter={(v: number) =>
                      `${(v / 1000).toFixed(1)}k`
                    }
                    dx={-4}
                    width={48}
                  />
                  <Tooltip content={<ReorderTooltip />} />

                  {/* Safety stock zone */}
                  <Area
                    type="monotone"
                    dataKey="safetyStock"
                    stroke="none"
                    fill="url(#gradDanger)"
                    fillOpacity={1}
                  />

                  {/* Reorder point reference line */}
                  <ReferenceLine
                    y={1800}
                    stroke="#F59E0B"
                    strokeDasharray="6 4"
                    strokeWidth={1.5}
                    label={{
                      value: 'Reorder Point',
                      position: 'right',
                      fill: '#F59E0B',
                      fontSize: 11,
                    }}
                  />

                  {/* Safety stock reference line */}
                  <ReferenceLine
                    y={800}
                    stroke="#EF4444"
                    strokeDasharray="6 4"
                    strokeWidth={1.5}
                    label={{
                      value: 'Safety Stock',
                      position: 'right',
                      fill: '#EF4444',
                      fontSize: 11,
                    }}
                  />

                  {/* Stock level */}
                  <Area
                    type="monotone"
                    dataKey="stock"
                    stroke="#3B82F6"
                    strokeWidth={2.5}
                    fill="url(#gradStock)"
                    dot={{ fill: '#3B82F6', r: 3, strokeWidth: 0 }}
                    activeDot={{
                      r: 5,
                      fill: '#3B82F6',
                      strokeWidth: 2,
                      stroke: '#0B1120',
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-3 flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded bg-blue-500" />
                <span className="text-xs text-slate-500">Stock Level</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded border-b border-dashed border-amber-500" />
                <span className="text-xs text-slate-500">Reorder Point</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded border-b border-dashed border-red-500" />
                <span className="text-xs text-slate-500">Safety Stock</span>
              </div>
            </div>
          </section>

          {/* Order Optimization Summary */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-100">
                Order Optimization Summary
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Current cycle optimization metrics
              </p>
            </div>

            <div className="space-y-6">
              {/* Container Utilization */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-200">
                      Container Utilization
                    </span>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-emerald-400">
                    87%
                  </span>
                </div>
                <ProgressBar value={87} max={100} color="bg-emerald-500" />
                <p className="mt-1.5 text-xs text-slate-500">
                  Above 85% threshold — good
                </p>
              </div>

              {/* Minimum Order Met */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-200">
                      Minimum Order Met
                    </span>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-blue-400">
                    6/8 suppliers
                  </span>
                </div>
                <ProgressBar value={6} max={8} color="bg-blue-500" />
                <p className="mt-1.5 text-xs text-slate-500">
                  2 suppliers below MOQ — consider consolidation
                </p>
              </div>

              {/* Freight Consolidation */}
              <div className="rounded-lg border border-white/[0.04] bg-white/[0.02] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-200">
                      Freight Consolidation
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  <span className="font-semibold text-slate-200">
                    3 shipments
                  </span>{' '}
                  consolidated, saving{' '}
                  <span className="font-semibold text-emerald-400">$4,200</span>{' '}
                  in freight costs
                </p>
              </div>

              {/* Total Savings */}
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-400/70">
                  Total Savings This Cycle
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-400">
                  $18,400
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Across container optimization, MOQ consolidation, and freight
                  savings
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
