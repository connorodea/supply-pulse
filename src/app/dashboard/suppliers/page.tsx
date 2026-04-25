'use client';

import { useState } from 'react';
import {
  ClipboardCheck,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  Users,
  Clock,
  ShieldAlert,
  Timer,
  ExternalLink,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  ReferenceLine,
  Cell,
} from 'recharts';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const periods = ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026'];

const kpiCards = [
  {
    label: 'Active Suppliers',
    value: '47',
    sub: '3 added this quarter',
    icon: Users,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
  },
  {
    label: 'Avg On-Time Rate',
    value: '91.3%',
    sub: '+2.1% from last quarter',
    trend: 'up' as const,
    icon: ClipboardCheck,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
  },
  {
    label: 'Avg Lead Time',
    value: '12.4 days',
    sub: '-1.2 days from last quarter',
    trend: 'down-good' as const,
    icon: Timer,
    color: 'text-violet-400',
    bgColor: 'bg-violet-500/10',
  },
  {
    label: 'At-Risk Suppliers',
    value: '5',
    sub: 'Require immediate attention',
    trend: 'warning' as const,
    icon: ShieldAlert,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
];

const supplierData = [
  {
    rank: 1,
    name: 'GlobalParts Manufacturing',
    onTime: 98.2,
    leadTime: '8 days',
    quality: 9.4,
    response: '2 hrs',
    overall: 96,
    trend: 'up' as const,
  },
  {
    rank: 2,
    name: 'Precision Components Ltd',
    onTime: 96.8,
    leadTime: '10 days',
    quality: 9.1,
    response: '4 hrs',
    overall: 93,
    trend: 'up' as const,
  },
  {
    rank: 3,
    name: 'Atlas Industrial Supply',
    onTime: 95.1,
    leadTime: '11 days',
    quality: 8.8,
    response: '3 hrs',
    overall: 91,
    trend: 'stable' as const,
  },
  {
    rank: 4,
    name: 'CoreTech Materials',
    onTime: 93.4,
    leadTime: '14 days',
    quality: 8.5,
    response: '6 hrs',
    overall: 87,
    trend: 'down' as const,
  },
  {
    rank: 5,
    name: 'Pacific Rim Distributors',
    onTime: 91.2,
    leadTime: '18 days',
    quality: 8.2,
    response: '8 hrs',
    overall: 82,
    trend: 'stable' as const,
  },
  {
    rank: 6,
    name: 'MidWest Metal Works',
    onTime: 88.7,
    leadTime: '15 days',
    quality: 7.9,
    response: '12 hrs',
    overall: 78,
    trend: 'down' as const,
  },
  {
    rank: 7,
    name: 'EuroSource GmbH',
    onTime: 85.3,
    leadTime: '22 days',
    quality: 7.5,
    response: '24 hrs',
    overall: 72,
    trend: 'down' as const,
  },
  {
    rank: 8,
    name: 'QuickShip Logistics',
    onTime: 82.1,
    leadTime: '20 days',
    quality: 7.1,
    response: '18 hrs',
    overall: 68,
    trend: 'down' as const,
  },
];

const leadTimeData = [
  { range: '1-5 days', count: 8, fill: '#10B981' },
  { range: '6-10 days', count: 14, fill: '#3B82F6' },
  { range: '11-15 days', count: 12, fill: '#8B5CF6' },
  { range: '16-20 days', count: 8, fill: '#F59E0B' },
  { range: '21+ days', count: 5, fill: '#EF4444' },
];

const onTimeTrendData = [
  { month: 'Nov 2025', actual: 88.4, target: 95 },
  { month: 'Dec 2025', actual: 89.1, target: 95 },
  { month: 'Jan 2026', actual: 89.7, target: 95 },
  { month: 'Feb 2026', actual: 90.3, target: 95 },
  { month: 'Mar 2026', actual: 91.0, target: 95 },
  { month: 'Apr 2026', actual: 91.3, target: 95 },
];

const atRiskAlerts = [
  {
    supplier: 'EuroSource GmbH',
    message:
      'Lead time increased 40% over last quarter. Consider backup sourcing.',
    severity: 'high' as const,
  },
  {
    supplier: 'QuickShip Logistics',
    message:
      'Quality score dropped below 7.5. Audit recommended.',
    severity: 'high' as const,
  },
  {
    supplier: 'Pacific Rim Distributors',
    message:
      '3 consecutive late shipments. Escalation required.',
    severity: 'medium' as const,
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function scoreColor(score: number): string {
  if (score >= 90) return 'text-emerald-400';
  if (score >= 80) return 'text-amber-400';
  return 'text-red-400';
}

function scoreBg(score: number): string {
  if (score >= 90) return 'bg-emerald-500/10';
  if (score >= 80) return 'bg-amber-500/10';
  return 'bg-red-500/10';
}

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  if (trend === 'up')
    return <TrendingUp className="h-4 w-4 text-emerald-400" />;
  if (trend === 'down')
    return <TrendingDown className="h-4 w-4 text-red-400" />;
  return <Minus className="h-4 w-4 text-slate-500" />;
}

function severityColor(severity: 'high' | 'medium' | 'low') {
  const map = {
    high: 'bg-red-500/15 text-red-400 ring-red-500/30',
    medium: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    low: 'bg-blue-500/15 text-blue-400 ring-blue-500/30',
  };
  const label = { high: 'High', medium: 'Medium', low: 'Low' };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${map[severity]}`}
    >
      {label[severity]}
    </span>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-[#1E293B] px-3 py-2 shadow-xl">
      <p className="text-sm font-medium text-slate-200">{label}</p>
      <p className="text-xs text-slate-400">
        {payload[0].value} suppliers
      </p>
    </div>
  );
}

function LineTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-[#1E293B] px-3 py-2 shadow-xl">
      <p className="mb-1 text-sm font-medium text-slate-200">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-xs text-slate-400">
          {p.dataKey === 'actual' ? 'Actual' : 'Target'}:{' '}
          <span className="font-medium text-slate-300">{p.value}%</span>
        </p>
      ))}
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SupplierPerformancePage() {
  const [period, setPeriod] = useState('Q1 2026');
  const [periodOpen, setPeriodOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B1120] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* ---- Header -------------------------------------------------- */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <ClipboardCheck className="h-5 w-5 text-emerald-400" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
                Supplier Performance
              </h1>
            </div>
            <p className="pl-[52px] text-sm text-slate-400">
              Track, score, and benchmark your supplier network
            </p>
          </div>

          {/* Period selector */}
          <div className="relative self-start">
            <button
              onClick={() => setPeriodOpen(!periodOpen)}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#1E293B] px-4 py-2 text-sm text-slate-300 transition-colors hover:border-white/20 hover:text-white"
            >
              {period}
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </button>
            {periodOpen && (
              <div className="absolute right-0 z-20 mt-1 w-36 rounded-lg border border-white/10 bg-[#1E293B] py-1 shadow-xl">
                {periods.map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setPeriod(p);
                      setPeriodOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-white/5 ${
                      period === p ? 'text-emerald-400' : 'text-slate-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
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
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                  )}
                  {kpi.trend === 'down-good' && (
                    <TrendingDown className="h-3.5 w-3.5 text-emerald-400" />
                  )}
                  {kpi.trend === 'warning' && (
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                  )}
                  <span
                    className={`text-xs ${
                      kpi.trend === 'warning'
                        ? 'text-amber-400'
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

        {/* ---- Supplier Scorecard Table -------------------------------- */}
        <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-100">
              Supplier Scorecards
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Composite scoring across delivery, quality, and responsiveness
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {[
                    'Rank',
                    'Supplier',
                    'On-Time %',
                    'Avg Lead Time',
                    'Quality Score',
                    'Response Time',
                    'Overall Score',
                    'Trend',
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
                {supplierData.map((s) => (
                  <tr
                    key={s.rank}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-xs font-semibold text-slate-300">
                        {s.rank}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm font-medium text-slate-200">
                      {s.name}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-sm font-medium ${scoreColor(s.onTime)}`}>
                        {s.onTime}%
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-sm text-slate-300">
                      {s.leadTime}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-sm font-medium ${scoreColor(s.quality * 10)}`}>
                        {s.quality}/10
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-sm text-slate-400">
                      {s.response}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 text-sm font-bold ${scoreColor(s.overall)} ${scoreBg(s.overall)}`}
                      >
                        {s.overall}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <TrendIcon trend={s.trend} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- Two-Column: Lead Time + On-Time Trend ------------------- */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Lead Time Distribution */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <h2 className="text-lg font-semibold text-slate-100">
              Lead Time Distribution
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Number of suppliers by average lead time range
            </p>
            <div className="mt-4 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={leadTimeData}
                  layout="vertical"
                  margin={{ top: 4, right: 16, bottom: 4, left: 0 }}
                >
                  <XAxis
                    type="number"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="range"
                    tick={{ fill: '#94A3B8', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={90}
                  />
                  <Tooltip
                    content={<BarTooltip />}
                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={28}>
                    {leadTimeData.map((entry) => (
                      <Cell key={entry.range} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* On-Time Delivery Trend */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <h2 className="text-lg font-semibold text-slate-100">
              On-Time Delivery Trend
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              6-month aggregate on-time delivery performance
            </p>
            <div className="mt-4 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={onTimeTrendData}
                  margin={{ top: 8, right: 16, bottom: 4, left: 0 }}
                >
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.04)"
                    strokeDasharray="4 4"
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[85, 100]}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <Tooltip content={<LineTooltip />} />
                  <ReferenceLine
                    y={95}
                    stroke="#F59E0B"
                    strokeDasharray="6 4"
                    strokeWidth={1.5}
                    label={{
                      value: 'Target 95%',
                      position: 'right',
                      fill: '#F59E0B',
                      fontSize: 11,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    dot={{ fill: '#10B981', r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: '#10B981', strokeWidth: 2, stroke: '#0B1120' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded bg-emerald-500" />
                <span className="text-xs text-slate-500">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded border-b border-dashed border-amber-500" />
                <span className="text-xs text-slate-500">Target (95%)</span>
              </div>
            </div>
          </section>
        </div>

        {/* ---- At-Risk Supplier Alerts --------------------------------- */}
        <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
          <div className="mb-5 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-lg font-semibold text-slate-100">
                At-Risk Supplier Alerts
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Suppliers flagged for performance degradation
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {atRiskAlerts.map((alert) => (
              <div
                key={alert.supplier}
                className="flex flex-col gap-3 rounded-lg border border-white/[0.04] bg-white/[0.02] px-5 py-4 transition-colors hover:border-white/10 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle
                      className={`h-4 w-4 ${
                        alert.severity === 'high'
                          ? 'text-red-400'
                          : 'text-amber-400'
                      }`}
                    />
                    <span className="text-sm font-semibold text-slate-200">
                      {alert.supplier}
                    </span>
                    {severityColor(alert.severity)}
                  </div>
                  <p className="pl-[26px] text-sm text-slate-400">
                    {alert.message}
                  </p>
                </div>
                <button className="flex items-center gap-1.5 self-start rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white sm:self-center">
                  View Details
                  <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
