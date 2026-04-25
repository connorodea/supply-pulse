'use client'

import { useState } from 'react'
import {
  Megaphone,
  Bell,
  Plus,
  TrendingUp,
  DollarSign,
  Package,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

/* ─── Mock Data ──────────────────────────────────────────────────────── */

const liftData = [
  { name: 'Winter Sale', expected: 28, actual: 32 },
  { name: "Valentine's Day", expected: 45, actual: 41 },
  { name: "President's Day", expected: 22, actual: 25 },
  { name: 'Spring Preview', expected: 35, actual: 38 },
]

type PromotionStatus = 'Active' | 'Upcoming' | 'Planning'

interface Promotion {
  name: string
  startDate: string
  endDate: string
  startDay: number
  endDay: number
  month: 'April' | 'May' | 'June'
  expectedLift: number
  affectedSkus: number
  status: PromotionStatus
  color: string
  barColor: string
}

const promotions: Promotion[] = [
  {
    name: 'Spring Clearance',
    startDate: 'Apr 15',
    endDate: 'Apr 30',
    startDay: 15,
    endDay: 30,
    month: 'April',
    expectedLift: 28,
    affectedSkus: 342,
    status: 'Active',
    color: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    barColor: '#3B82F6',
  },
  {
    name: 'Memorial Day Sale',
    startDate: 'May 20',
    endDate: 'May 27',
    month: 'May',
    startDay: 20,
    endDay: 27,
    expectedLift: 45,
    affectedSkus: 528,
    status: 'Upcoming',
    color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    barColor: '#10B981',
  },
  {
    name: 'B2B Volume Discount',
    startDate: 'May 1',
    endDate: 'May 31',
    month: 'May',
    startDay: 1,
    endDay: 31,
    expectedLift: 18,
    affectedSkus: 1204,
    status: 'Upcoming',
    color: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    barColor: '#F59E0B',
  },
  {
    name: 'Summer Launch',
    startDate: 'Jun 1',
    endDate: 'Jun 15',
    month: 'June',
    startDay: 1,
    endDay: 15,
    expectedLift: 35,
    affectedSkus: 890,
    status: 'Planning',
    color: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/20',
    barColor: '#64748B',
  },
]

type AlertUrgency = 'overdue' | 'due-today' | 'due-soon' | 'expected'

interface DueToBuyAlert {
  customer: string
  lastOrder: number
  avgCycle: number
  message: string
  urgency: AlertUrgency
}

const dueToBuyAlerts: DueToBuyAlert[] = [
  {
    customer: 'Meridian Supply Co.',
    lastOrder: 28,
    avgCycle: 21,
    message: 'Likely to order within 3 days',
    urgency: 'due-soon',
  },
  {
    customer: 'Atlas Distribution',
    lastOrder: 14,
    avgCycle: 14,
    message: 'Due today',
    urgency: 'due-today',
  },
  {
    customer: 'NovaParts Global',
    lastOrder: 35,
    avgCycle: 30,
    message: '5 days overdue',
    urgency: 'overdue',
  },
  {
    customer: 'ClearPath MFG',
    lastOrder: 7,
    avgCycle: 28,
    message: 'Expected in 21 days',
    urgency: 'expected',
  },
  {
    customer: 'Summit Wholesale',
    lastOrder: 42,
    avgCycle: 45,
    message: 'Expected in 3 days',
    urgency: 'expected',
  },
]

const urgencyStyles: Record<AlertUrgency, { dot: string; text: string }> = {
  overdue: { dot: 'bg-red-400', text: 'text-red-400' },
  'due-today': { dot: 'bg-amber-400', text: 'text-amber-400' },
  'due-soon': { dot: 'bg-amber-400', text: 'text-amber-400' },
  expected: { dot: 'bg-emerald-400', text: 'text-slate-400' },
}

type PreBuildStatus = 'Ready' | 'Building' | 'At Risk'

interface AffectedProduct {
  sku: string
  product: string
  promotion: string
  currentStock: number
  projectedDemand: number
  status: PreBuildStatus
  gap: number
}

const affectedProducts: AffectedProduct[] = [
  { sku: 'SKU-1024', product: 'Industrial Bearing Kit', promotion: 'Spring Clearance', currentStock: 4200, projectedDemand: 3800, status: 'Ready', gap: 400 },
  { sku: 'SKU-0892', product: 'Hydraulic Pump Assembly', promotion: 'Spring Clearance', currentStock: 890, projectedDemand: 1200, status: 'At Risk', gap: -310 },
  { sku: 'SKU-2156', product: 'Precision Valve Set', promotion: 'Memorial Day Sale', currentStock: 3100, projectedDemand: 2400, status: 'Ready', gap: 700 },
  { sku: 'SKU-0341', product: 'Steel Flange Connector', promotion: 'Memorial Day Sale', currentStock: 560, projectedDemand: 920, status: 'Building', gap: -360 },
  { sku: 'SKU-1877', product: 'Carbon Filter Module', promotion: 'B2B Volume Discount', currentStock: 2800, projectedDemand: 2600, status: 'Building', gap: 200 },
  { sku: 'SKU-3047', product: 'HEPA Air Filter Panel', promotion: 'Summer Launch', currentStock: 150, projectedDemand: 980, status: 'At Risk', gap: -830 },
]

const preBuildBadgeColors: Record<PreBuildStatus, string> = {
  Ready: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  Building: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  'At Risk': 'bg-red-500/15 text-red-400 border-red-500/20',
}

/* ─── Custom Tooltip ─────────────────────────────────────────────────── */

function LiftTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#1E293B] px-4 py-3 shadow-xl">
      <p className="mb-2 text-xs font-medium text-text-secondary">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-text-secondary">{entry.name}:</span>
          <span className="font-semibold text-text-primary">{entry.value}%</span>
        </div>
      ))}
    </div>
  )
}

/* ─── Calendar Row ───────────────────────────────────────────────────── */

function CalendarRow({ promo }: { promo: Promotion }) {
  const totalDays = 30
  const leftPct = ((promo.startDay - 1) / totalDays) * 100
  const widthPct = ((promo.endDay - promo.startDay + 1) / totalDays) * 100

  return (
    <div className="group flex items-center gap-4 rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3.5 transition-all duration-150 hover:border-white/[0.08] hover:bg-white/[0.04]">
      {/* Left info */}
      <div className="w-44 shrink-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-text-primary">{promo.name}</p>
        </div>
        <p className="mt-0.5 text-xs text-text-tertiary">
          {promo.startDate} — {promo.endDate}
        </p>
      </div>

      {/* Timeline bar */}
      <div className="relative flex-1 h-8 rounded-md bg-white/[0.03]">
        <div
          className="absolute top-1 bottom-1 rounded-md transition-all duration-200"
          style={{
            left: `${leftPct}%`,
            width: `${widthPct}%`,
            backgroundColor: promo.barColor,
            opacity: 0.25,
          }}
        />
        <div
          className="absolute top-1 bottom-1 rounded-md"
          style={{
            left: `${leftPct}%`,
            width: `${widthPct}%`,
            borderLeft: `2px solid ${promo.barColor}`,
          }}
        />
      </div>

      {/* Right info */}
      <div className="flex items-center gap-4 shrink-0">
        <div className="text-right">
          <p className="text-xs text-text-tertiary">Lift</p>
          <p className="text-sm font-semibold text-text-primary">+{promo.expectedLift}%</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-tertiary">SKUs</p>
          <p className="text-sm font-medium text-text-primary">{promo.affectedSkus.toLocaleString()}</p>
        </div>
        <span
          className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${promo.color}`}
        >
          {promo.status}
        </span>
      </div>
    </div>
  )
}

/* ─── Page Component ─────────────────────────────────────────────────── */

export default function PromotionPlanningPage() {
  const [activeMonth] = useState<'April' | 'May' | 'June' | null>(null)

  const filteredPromos = activeMonth
    ? promotions.filter((p) => p.month === activeMonth)
    : promotions

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/10">
              <Megaphone className="h-5 w-5 text-accent-blue" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                Promotion Planning
              </h1>
              <p className="text-sm text-text-tertiary">
                Model promotional impact on demand, inventory, and revenue
              </p>
            </div>
          </div>

          <button className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent-blue px-4 text-sm font-medium text-white transition-colors hover:bg-accent-blue-hover">
            <Plus className="h-4 w-4" />
            Create Promotion
          </button>
        </div>

        {/* ── KPI Row ────────────────────────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-all duration-200 hover:border-white/[0.12]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                  Active Promotions
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary lg:text-3xl">4</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                <Megaphone className="h-5 w-5 text-blue-400" />
              </div>
            </div>
            <p className="mt-1.5 text-xs text-text-tertiary">3 upcoming</p>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-all duration-200 hover:border-white/[0.12]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                  Avg Lift
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary lg:text-3xl">+34%</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <TrendingUp className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <p className="mt-1.5 text-xs text-text-tertiary">demand increase during promos</p>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-all duration-200 hover:border-white/[0.12]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                  Revenue Impact
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary lg:text-3xl">+$420K</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <DollarSign className="h-5 w-5 text-amber-400" />
              </div>
            </div>
            <p className="mt-1.5 text-xs text-text-tertiary">from current promos</p>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-all duration-200 hover:border-white/[0.12]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                  Inventory Pre-Built
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary lg:text-3xl">89%</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <Package className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className="text-xs text-text-tertiary">ready</span>
              <span className="text-[10px] text-text-tertiary">&middot;</span>
              <span className="text-xs text-red-400">11% at risk of stockout</span>
            </div>
          </div>
        </div>

        {/* ── Promotion Calendar ─────────────────────────────────── */}
        <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-4.5 w-4.5 text-accent-blue" />
              <div>
                <h2 className="text-base font-semibold text-text-primary">
                  Promotion Calendar — Q2 2026
                </h2>
                <p className="mt-0.5 text-xs text-text-tertiary">
                  Timeline view of active and upcoming promotions
                </p>
              </div>
            </div>
          </div>

          {/* Month headers */}
          <div className="mb-3 flex items-center gap-4">
            <div className="w-44 shrink-0" />
            <div className="flex-1 grid grid-cols-3 gap-0">
              {['April', 'May', 'June'].map((month) => (
                <div key={month} className="text-center">
                  <span className="text-xs font-medium text-text-tertiary">{month}</span>
                </div>
              ))}
            </div>
            <div className="w-64 shrink-0" />
          </div>

          {/* Promo rows grouped by month */}
          <div className="space-y-2">
            {/* April promos */}
            <div className="space-y-1.5">
              <p className="px-1 text-[11px] font-semibold uppercase tracking-widest text-text-tertiary">
                April
              </p>
              {filteredPromos
                .filter((p) => p.month === 'April')
                .map((promo) => (
                  <CalendarRow key={promo.name} promo={promo} />
                ))}
            </div>

            {/* May promos */}
            <div className="mt-3 space-y-1.5">
              <p className="px-1 text-[11px] font-semibold uppercase tracking-widest text-text-tertiary">
                May
              </p>
              {filteredPromos
                .filter((p) => p.month === 'May')
                .map((promo) => (
                  <CalendarRow key={promo.name} promo={promo} />
                ))}
            </div>

            {/* June promos */}
            <div className="mt-3 space-y-1.5">
              <p className="px-1 text-[11px] font-semibold uppercase tracking-widest text-text-tertiary">
                June
              </p>
              {filteredPromos
                .filter((p) => p.month === 'June')
                .map((promo) => (
                  <CalendarRow key={promo.name} promo={promo} />
                ))}
            </div>
          </div>
        </div>

        {/* ── Two-Column Section ─────────────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Promotional Lift Analysis */}
          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-4.5 w-4.5 text-accent-blue" />
              <h2 className="text-base font-semibold text-text-primary">
                Promotional Lift Analysis
              </h2>
            </div>

            <div className="mb-3 flex items-center gap-4 text-xs text-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-4 rounded-sm bg-blue-500" />
                Expected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-4 rounded-sm bg-emerald-500" />
                Actual
              </span>
            </div>

            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={liftData}
                  margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
                  barCategoryGap="25%"
                  barGap={4}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.04)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    dy={8}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    tickFormatter={(v: number) => `${v}%`}
                    dx={-4}
                    width={44}
                  />
                  <Tooltip content={<LiftTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                  <Bar
                    dataKey="expected"
                    name="Expected"
                    fill="#3B82F6"
                    radius={[4, 4, 0, 0]}
                    barSize={24}
                  />
                  <Bar
                    dataKey="actual"
                    name="Actual"
                    fill="#10B981"
                    radius={[4, 4, 0, 0]}
                    barSize={24}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Due-to-Buy Alerts */}
          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
            <div className="mb-4 flex items-center gap-2">
              <Bell className="h-4.5 w-4.5 text-amber-400" />
              <h2 className="text-base font-semibold text-text-primary">
                Due-to-Buy Alerts
              </h2>
              <span className="ml-auto rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-400">
                8 alerts
              </span>
            </div>

            <div className="space-y-2">
              {dueToBuyAlerts.map((alert) => {
                const style = urgencyStyles[alert.urgency]
                return (
                  <div
                    key={alert.customer}
                    className="group rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3.5 transition-all duration-150 hover:border-white/[0.08] hover:bg-white/[0.04]"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-text-primary">
                          {alert.customer}
                        </p>
                        <p className="mt-0.5 text-xs text-text-tertiary">
                          Last order {alert.lastOrder} days ago (avg cycle: {alert.avgCycle} days)
                        </p>
                        <p className={`mt-1 text-xs font-medium ${style.text}`}>
                          {alert.message}
                        </p>
                      </div>
                      <button className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-text-tertiary transition-colors hover:bg-white/[0.06] hover:text-text-primary">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* ── Affected Products Table ────────────────────────────── */}
        <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="h-4.5 w-4.5 text-accent-blue" />
              <h2 className="text-base font-semibold text-text-primary">
                Affected Products
              </h2>
            </div>
            <span className="text-xs text-text-tertiary">
              {affectedProducts.length} products across active promotions
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {[
                    'SKU',
                    'Product',
                    'Promotion',
                    'Current Stock',
                    'Projected Demand',
                    'Pre-Build Status',
                    'Gap',
                  ].map((header) => (
                    <th
                      key={header}
                      className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary first:pl-0 last:pr-0"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {affectedProducts.map((row) => (
                  <tr
                    key={row.sku}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-sm font-medium text-accent-blue first:pl-0">
                      {row.sku}
                    </td>
                    <td className="px-3 py-3 text-sm text-text-primary">
                      {row.product}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm text-text-secondary">
                      {row.promotion}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm tabular-nums text-text-primary">
                      {row.currentStock.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm tabular-nums text-text-primary">
                      {row.projectedDemand.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${preBuildBadgeColors[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 last:pr-0">
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          row.gap >= 0 ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {row.gap >= 0 ? '+' : ''}
                        {row.gap.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
