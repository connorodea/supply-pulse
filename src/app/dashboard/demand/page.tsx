'use client'

import { useState, useMemo } from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import {
  Brain,
  AlertTriangle,
  BarChart3,
  Search,
  Download,
  ChevronDown,
  Filter,
  TrendingUp,
  TrendingDown,
  Minus,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from 'lucide-react'

/* ─── Mock Data ──────────────────────────────────────────────────────── */

const forecastData = [
  { month: 'Oct 2025', actual: 41200, forecast: null, upper: null, lower: null },
  { month: 'Nov 2025', actual: 43800, forecast: null, upper: null, lower: null },
  { month: 'Dec 2025', actual: 52100, forecast: null, upper: null, lower: null },
  { month: 'Jan 2026', actual: 38900, forecast: null, upper: null, lower: null },
  { month: 'Feb 2026', actual: 42600, forecast: null, upper: null, lower: null },
  { month: 'Mar 2026', actual: 45300, forecast: 45300, upper: 45300, lower: 45300 },
  { month: 'Apr 2026', actual: null, forecast: 47800, upper: 51200, lower: 44400 },
  { month: 'May 2026', actual: null, forecast: 50200, upper: 55100, lower: 45300 },
  { month: 'Jun 2026', actual: null, forecast: 52600, upper: 58800, lower: 46400 },
]

const categoryData = [
  { name: 'Electronics', units: 34500 },
  { name: 'Auto Parts', units: 28200 },
  { name: 'Industrial', units: 22100 },
  { name: 'Consumer Goods', units: 18900 },
  { name: 'Healthcare', units: 15300 },
]

const categoryBarColors = ['#3B82F6', '#6366F1', '#8B5CF6', '#A78BFA', '#C4B5FD']

type AnomalyStatus = 'Investigating' | 'Seasonal' | 'End of Life' | 'Promo Effect' | 'Cycle Shift'

interface Anomaly {
  sku: string
  description: string
  status: AnomalyStatus
}

const anomalies: Anomaly[] = [
  { sku: 'SKU-8834', description: 'Unusual 340% spike on Mar 15', status: 'Investigating' },
  { sku: 'SKU-2291', description: 'Demand dropped 78% — seasonal?', status: 'Seasonal' },
  { sku: 'SKU-4521', description: 'Trending to zero demand', status: 'End of Life' },
  { sku: 'SKU-1156', description: 'New pattern detected post-promotion', status: 'Promo Effect' },
  { sku: 'SKU-9902', description: 'Cyclical pattern shifted 2 weeks', status: 'Cycle Shift' },
]

const anomalyBadgeColors: Record<AnomalyStatus, string> = {
  Investigating: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  Seasonal: 'bg-sky-500/15 text-sky-400 border-sky-500/20',
  'End of Life': 'bg-zinc-500/15 text-zinc-400 border-zinc-500/20',
  'Promo Effect': 'bg-violet-500/15 text-violet-400 border-violet-500/20',
  'Cycle Shift': 'bg-rose-500/15 text-rose-400 border-rose-500/20',
}

type SKUStatus = 'On Track' | 'At Risk' | 'Critical' | 'End of Life'

interface SKURow {
  sku: string
  name: string
  category: string
  currentStock: number
  forecast30: number
  forecast90: number
  accuracy: number
  status: SKUStatus
}

const skuData: SKURow[] = [
  { sku: 'SKU-1001', name: '6205-2RS Ball Bearing', category: 'Industrial', currentStock: 4200, forecast30: 1850, forecast90: 5400, accuracy: 97.1, status: 'On Track' },
  { sku: 'SKU-1024', name: 'Hydraulic Cylinder Seal Kit', category: 'Industrial', currentStock: 890, forecast30: 1200, forecast90: 3600, accuracy: 94.8, status: 'At Risk' },
  { sku: 'SKU-2291', name: 'Silicone Radiator Hose 38mm', category: 'Auto Parts', currentStock: 3100, forecast30: 620, forecast90: 1400, accuracy: 91.2, status: 'On Track' },
  { sku: 'SKU-3047', name: 'HEPA Air Filter Panel 20x25', category: 'Healthcare', currentStock: 150, forecast30: 980, forecast90: 2900, accuracy: 96.5, status: 'Critical' },
  { sku: 'SKU-4521', name: 'DIN Rail Terminal Block 10A', category: 'Electronics', currentStock: 12400, forecast30: 340, forecast90: 420, accuracy: 88.3, status: 'End of Life' },
  { sku: 'SKU-5580', name: 'Nitrile O-Ring Assortment Kit', category: 'Industrial', currentStock: 2800, forecast30: 1100, forecast90: 3200, accuracy: 95.9, status: 'On Track' },
  { sku: 'SKU-6612', name: 'Ceramic Disc Brake Pad Set', category: 'Auto Parts', currentStock: 560, forecast30: 890, forecast90: 2700, accuracy: 93.7, status: 'At Risk' },
  { sku: 'SKU-8834', name: 'USB-C PD Charging Module 65W', category: 'Electronics', currentStock: 7200, forecast30: 4500, forecast90: 13200, accuracy: 97.8, status: 'On Track' },
]

const statusBadgeColors: Record<SKUStatus, string> = {
  'On Track': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  'At Risk': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  Critical: 'bg-red-500/15 text-red-400 border-red-500/20',
  'End of Life': 'bg-zinc-500/15 text-zinc-400 border-zinc-500/20',
}

/* ─── Custom Tooltip ─────────────────────────────────────────────────── */

function ForecastTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-white/10 bg-[#1E293B] px-4 py-3 shadow-xl">
      <p className="mb-2 text-xs font-medium text-text-secondary">{label}</p>
      {payload.map((entry) => {
        if (entry.dataKey === 'upper' || entry.dataKey === 'lower') return null
        const isActual = entry.dataKey === 'actual'
        return (
          <div key={entry.dataKey} className="flex items-center gap-2 text-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: isActual ? '#10B981' : '#3B82F6' }}
            />
            <span className="text-text-secondary">
              {isActual ? 'Actual' : 'Forecast'}:
            </span>
            <span className="font-semibold text-text-primary">
              {entry.value?.toLocaleString()} units
            </span>
          </div>
        )
      })}
    </div>
  )
}

function CategoryTooltip({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { name: string } }> }) {
  if (!active || !payload?.length) return null
  const entry = payload[0]
  return (
    <div className="rounded-xl border border-white/10 bg-[#1E293B] px-4 py-3 shadow-xl">
      <p className="mb-1 text-xs font-medium text-text-secondary">{entry.payload.name}</p>
      <p className="text-sm font-semibold text-text-primary">{entry.value.toLocaleString()} units</p>
    </div>
  )
}

/* ─── KPI Card ───────────────────────────────────────────────────────── */

function KPICard({
  label,
  value,
  trend,
  trendDirection,
  subtitle,
}: {
  label: string
  value: string
  trend?: string
  trendDirection?: 'up' | 'down' | 'neutral'
  subtitle?: string
}) {
  const TrendIcon =
    trendDirection === 'up'
      ? ArrowUpRight
      : trendDirection === 'down'
        ? ArrowDownRight
        : Minus

  const trendColor =
    trendDirection === 'up'
      ? 'text-emerald-400'
      : trendDirection === 'down'
        ? 'text-red-400'
        : 'text-text-tertiary'

  return (
    <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-all duration-200 hover:border-white/[0.12]">
      <p className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
        {label}
      </p>
      <div className="mt-2 flex items-end gap-2.5">
        <span className="text-2xl font-bold tracking-tight text-text-primary lg:text-3xl">
          {value}
        </span>
        {trend && (
          <span className={`mb-0.5 flex items-center gap-0.5 text-xs font-medium ${trendColor}`}>
            <TrendIcon className="h-3.5 w-3.5" />
            {trend}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="mt-1.5 text-xs text-text-tertiary">{subtitle}</p>
      )}
    </div>
  )
}

/* ─── Page Component ─────────────────────────────────────────────────── */

export default function DemandForecastingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [timeRange, setTimeRange] = useState('90D')
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false)

  const timeRanges = ['30D', '90D', '6M', '12M']

  const filteredSKUs = useMemo(() => {
    if (!searchQuery.trim()) return skuData
    const q = searchQuery.toLowerCase()
    return skuData.filter(
      (row) =>
        row.sku.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q)
    )
  }, [searchQuery])

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/10">
              <Brain className="h-5 w-5 text-accent-blue" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                Demand Forecasting
              </h1>
              <p className="text-sm text-text-tertiary">
                AI-powered demand predictions across your product catalog
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Time Range Dropdown */}
            <div className="relative">
              <button
                onClick={() => setTimeDropdownOpen(!timeDropdownOpen)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#1E293B] px-3 text-sm font-medium text-text-secondary transition-colors hover:border-white/[0.12] hover:text-text-primary"
              >
                {timeRange}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {timeDropdownOpen && (
                <div className="absolute right-0 z-20 mt-1.5 w-28 rounded-lg border border-white/[0.06] bg-[#1E293B] py-1 shadow-xl">
                  {timeRanges.map((range) => (
                    <button
                      key={range}
                      onClick={() => {
                        setTimeRange(range)
                        setTimeDropdownOpen(false)
                      }}
                      className={`flex w-full items-center px-3 py-1.5 text-sm transition-colors hover:bg-white/[0.04] ${
                        range === timeRange
                          ? 'font-medium text-accent-blue'
                          : 'text-text-secondary'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#1E293B] px-3 text-sm font-medium text-text-secondary transition-colors hover:border-white/[0.12] hover:text-text-primary">
              <Filter className="h-3.5 w-3.5" />
              Category
            </button>

            <button className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#1E293B] px-3 text-sm font-medium text-text-secondary transition-colors hover:border-white/[0.12] hover:text-text-primary">
              <Download className="h-3.5 w-3.5" />
              Export
            </button>
          </div>
        </div>

        {/* ── KPI Row ────────────────────────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard
            label="Forecast Accuracy"
            value="96.2%"
            trend="+1.4%"
            trendDirection="up"
            subtitle="vs. 94.8% last period"
          />
          <KPICard
            label="Mean Absolute Error"
            value="3.8%"
            trend="-0.6%"
            trendDirection="down"
            subtitle="Lower is better"
          />
          <KPICard
            label="Bias Score"
            value="+0.2%"
            trend="Stable"
            trendDirection="neutral"
            subtitle="Near zero = well-calibrated"
          />
          <KPICard
            label="SKUs Forecasted"
            value="12,847"
            trend="+312"
            trendDirection="up"
            subtitle="Active SKUs in model"
          />
        </div>

        {/* ── Main Forecast Chart ────────────────────────────────── */}
        <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-text-primary">
                Demand Forecast — All Categories
              </h2>
              <p className="mt-0.5 text-xs text-text-tertiary">
                Historical actuals and AI-predicted demand with confidence intervals
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-4 rounded-sm bg-emerald-500" />
                Actual
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-4 rounded-sm bg-blue-500" />
                Forecast
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-4 rounded-sm bg-blue-500/20" />
                Confidence
              </span>
            </div>
          </div>

          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={forecastData}
                margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="gradientActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradientForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                  dx={-4}
                  width={48}
                />
                <Tooltip content={<ForecastTooltip />} />

                {/* Confidence band — upper bound */}
                <Area
                  type="monotone"
                  dataKey="upper"
                  stroke="none"
                  fill="rgba(59,130,246,0.08)"
                  connectNulls={false}
                />
                {/* Confidence band — lower bound (white out below) */}
                <Area
                  type="monotone"
                  dataKey="lower"
                  stroke="none"
                  fill="#1E293B"
                  connectNulls={false}
                />

                {/* Actual line */}
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#gradientActual)"
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0, fill: '#10B981' }}
                  connectNulls={false}
                />

                {/* Forecast line */}
                <Area
                  type="monotone"
                  dataKey="forecast"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  strokeDasharray="6 3"
                  fill="url(#gradientForecast)"
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0, fill: '#3B82F6' }}
                  connectNulls={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Two-Column Section ─────────────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Anomaly Detection */}
          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
            <div className="mb-4 flex items-center gap-2">
              <AlertTriangle className="h-4.5 w-4.5 text-amber-400" />
              <h2 className="text-base font-semibold text-text-primary">
                Anomaly Detection
              </h2>
              <span className="ml-auto rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-400">
                {anomalies.length} detected
              </span>
            </div>

            <div className="space-y-2">
              {anomalies.map((anomaly) => (
                <div
                  key={anomaly.sku}
                  className="group flex items-center gap-3 rounded-lg border border-white/[0.04] bg-white/[0.02] px-3.5 py-3 transition-all duration-150 hover:border-white/[0.08] hover:bg-white/[0.04]"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04]">
                    <Activity className="h-3.5 w-3.5 text-text-tertiary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {anomaly.sku}: {anomaly.description}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${anomalyBadgeColors[anomaly.status]}`}
                  >
                    {anomaly.status}
                  </span>
                  <button className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-text-tertiary transition-colors hover:bg-white/[0.06] hover:text-text-primary">
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
            <div className="mb-4 flex items-center gap-2">
              <BarChart3 className="h-4.5 w-4.5 text-accent-blue" />
              <h2 className="text-base font-semibold text-text-primary">
                Category Breakdown
              </h2>
            </div>

            <div className="h-[268px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  layout="vertical"
                  margin={{ top: 0, right: 12, left: 0, bottom: 0 }}
                  barCategoryGap="20%"
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.04)"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94A3B8', fontSize: 12 }}
                    width={110}
                  />
                  <Tooltip content={<CategoryTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                  <Bar dataKey="units" radius={[0, 6, 6, 0]} barSize={24}>
                    {categoryData.map((_, index) => (
                      <Cell key={index} fill={categoryBarColors[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── SKU-Level Forecasts Table ───────────────────────────── */}
        <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-base font-semibold text-text-primary">
              SKU-Level Forecasts
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-tertiary" />
              <input
                type="text"
                placeholder="Search SKU, product, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-full rounded-lg border border-white/[0.06] bg-white/[0.03] pl-9 pr-3 text-sm text-text-primary placeholder:text-text-tertiary transition-colors focus:border-accent-blue/40 focus:outline-none focus:ring-1 focus:ring-accent-blue/20"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {['SKU', 'Product Name', 'Category', 'Current Stock', '30-Day Forecast', '90-Day Forecast', 'Accuracy', 'Status'].map(
                    (header) => (
                      <th
                        key={header}
                        className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary first:pl-0 last:pr-0"
                      >
                        {header}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {filteredSKUs.map((row) => (
                  <tr
                    key={row.sku}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-sm font-mono font-medium text-accent-blue first:pl-0">
                      {row.sku}
                    </td>
                    <td className="px-3 py-3 text-sm text-text-primary">
                      {row.name}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm text-text-secondary">
                      {row.category}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm tabular-nums text-text-primary">
                      {row.currentStock.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm tabular-nums text-text-primary">
                      {row.forecast30.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm tabular-nums text-text-primary">
                      {row.forecast90.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm tabular-nums text-text-primary">
                      {row.accuracy}%
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 last:pr-0">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusBadgeColors[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredSKUs.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-3 py-12 text-center text-sm text-text-tertiary"
                    >
                      No SKUs matching &ldquo;{searchQuery}&rdquo;
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
