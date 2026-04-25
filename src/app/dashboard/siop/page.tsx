'use client';

import {
  Users,
  TrendingUp,
  ArrowUpRight,
  AlertCircle,
  CheckCircle,
  Clock,
  Target,
  DollarSign,
  BarChart3,
  Layers,
  FileText,
  CalendarClock,
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const demandSupplyData = [
  { month: 'Jan', demand: 3200, supply: 3100, capacity: 4500, gap: 100 },
  { month: 'Feb', demand: 3600, supply: 3400, capacity: 4500, gap: 200 },
  { month: 'Mar', demand: 4100, supply: 3900, capacity: 4500, gap: 200 },
  { month: 'Apr', demand: 4400, supply: 4200, capacity: 4500, gap: 200 },
  { month: 'May', demand: 4800, supply: 4300, capacity: 4500, gap: 500 },
  { month: 'Jun', demand: 5100, supply: 4400, capacity: 4500, gap: 700 },
];

interface Scenario {
  name: string;
  revenue: string;
  margin: string;
  risk: 'Low' | 'Medium' | 'High';
  active: boolean;
}

const scenarios: Scenario[] = [
  { name: 'Base Case', revenue: '$4.8M', margin: '32%', risk: 'Low', active: true },
  { name: 'Upside', revenue: '$5.4M', margin: '34%', risk: 'Medium', active: false },
  { name: 'Downside', revenue: '$3.9M', margin: '28%', risk: 'High', active: false },
];

const scenarioBorderColors: Record<string, string> = {
  'Base Case': 'border-emerald-500/40',
  Upside: 'border-blue-500/40',
  Downside: 'border-amber-500/40',
};

const scenarioActiveBg: Record<string, string> = {
  'Base Case': 'bg-emerald-500/[0.06]',
  Upside: 'bg-blue-500/[0.06]',
  Downside: 'bg-amber-500/[0.06]',
};

const riskStyles: Record<string, string> = {
  Low: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  Medium: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
  High: 'bg-red-500/15 text-red-400 ring-red-500/30',
};

interface DepartmentAlignment {
  name: string;
  alignment: number;
}

const departments: DepartmentAlignment[] = [
  { name: 'Sales', alignment: 92 },
  { name: 'Operations', alignment: 88 },
  { name: 'Finance', alignment: 85 },
  { name: 'Procurement', alignment: 78 },
];

type ActionStatus = 'Overdue' | 'Due Soon' | 'On Track';

interface ActionItem {
  task: string;
  assignee: string;
  due: string;
  status: ActionStatus;
}

const actionItems: ActionItem[] = [
  { task: 'Review Q2 capacity constraints', assignee: 'Ops Team', due: 'Apr 28', status: 'Overdue' },
  { task: 'Finalize promotional calendar', assignee: 'Marketing', due: 'Apr 30', status: 'Due Soon' },
  { task: 'Update supplier lead times', assignee: 'Procurement', due: 'May 2', status: 'On Track' },
  { task: 'Approve safety stock increases', assignee: 'Finance', due: 'May 5', status: 'On Track' },
  { task: 'Validate new product forecasts', assignee: 'Sales', due: 'May 8', status: 'On Track' },
];

const actionStatusStyles: Record<ActionStatus, string> = {
  Overdue: 'bg-red-500/15 text-red-400 ring-red-500/30',
  'Due Soon': 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
  'On Track': 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function alignmentBarColor(value: number): string {
  if (value >= 85) return 'bg-emerald-500';
  if (value >= 70) return 'bg-amber-500';
  return 'bg-red-500';
}

function alignmentTextColor(value: number): string {
  if (value >= 85) return 'text-emerald-400';
  if (value >= 70) return 'text-amber-400';
  return 'text-red-400';
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-[#1E293B] px-4 py-3 shadow-xl">
      <p className="mb-2 text-xs font-medium text-slate-400">{label} 2026</p>
      {payload.map((p: any) => {
        if (p.dataKey === 'gap') return null;
        const labels: Record<string, string> = {
          demand: 'Demand',
          supply: 'Supply',
          capacity: 'Capacity',
        };
        const colors: Record<string, string> = {
          demand: '#3B82F6',
          supply: '#10B981',
          capacity: '#F59E0B',
        };
        return (
          <div key={p.dataKey} className="flex items-center gap-2 text-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: colors[p.dataKey] }}
            />
            <span className="text-slate-400">
              {labels[p.dataKey]}:
            </span>
            <span className="font-semibold text-slate-200">
              {p.value.toLocaleString()} units
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ChartLegend() {
  return (
    <div className="mt-3 flex items-center justify-center gap-6">
      <div className="flex items-center gap-2">
        <span className="h-0.5 w-5 rounded bg-blue-500" />
        <span className="text-xs text-slate-500">Demand</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-0.5 w-5 rounded bg-emerald-500" />
        <span className="text-xs text-slate-500">Supply</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-0.5 w-5 rounded border-b border-dashed border-amber-500" />
        <span className="text-xs text-slate-500">Capacity</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-3 w-5 rounded bg-red-500/20" />
        <span className="text-xs text-slate-500">Gap</span>
      </div>
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SIOPPlanningPage() {
  return (
    <div className="min-h-screen bg-[#0B1120] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-8">
        {/* ---- Header -------------------------------------------------- */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
                <Users className="h-5 w-5 text-violet-400" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
                S&OP Planning
              </h1>
            </div>
            <p className="pl-[52px] text-sm text-slate-400">
              Cross-functional alignment of demand, supply, and financial plans
            </p>
          </div>

          <div className="flex items-center gap-3 self-start">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#1E293B] px-4 py-2 text-sm text-slate-300">
              <CalendarClock className="h-4 w-4 text-slate-500" />
              Current Cycle: April 2026
            </span>
            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
              <Layers className="h-4 w-4" />
              New Scenario
            </button>
          </div>
        </div>

        {/* ---- KPI Cards ----------------------------------------------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Revenue Forecast */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Revenue Forecast
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              $4.8M
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-xs text-emerald-400">+14.3% ahead</span>
              <span className="text-xs text-slate-500">vs $4.2M plan</span>
            </div>
          </div>

          {/* Demand-Supply Gap */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Demand-Supply Gap
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                <BarChart3 className="h-4 w-4 text-blue-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              2.3%
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-inset ring-emerald-500/30">
                Within Threshold
              </span>
              <span className="text-xs text-slate-500">Target: &lt;5%</span>
            </div>
          </div>

          {/* Consensus Score */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Consensus Score
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10">
                <Target className="h-4 w-4 text-violet-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              87%
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Cross-team alignment percentage
            </p>
          </div>

          {/* Open Action Items */}
          <div className="group rounded-xl border border-white/[0.06] bg-[#1E293B] p-5 transition-colors hover:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Open Action Items
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
                <AlertCircle className="h-4 w-4 text-amber-400" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              12
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] font-medium text-red-400 ring-1 ring-inset ring-red-500/30">
                5 high priority
              </span>
            </div>
          </div>
        </div>

        {/* ---- Main Chart: Demand vs Supply vs Capacity ---------------- */}
        <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-100">
                Demand vs Supply vs Capacity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                6-month outlook with gap analysis (Jan-Jun 2026)
              </p>
            </div>
          </div>

          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={demandSupplyData}
                margin={{ top: 8, right: 16, bottom: 4, left: 0 }}
              >
                <defs>
                  <linearGradient
                    id="gradGap"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#EF4444" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#EF4444" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="rgba(255,255,255,0.04)"
                  strokeDasharray="3 3"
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
                  tickFormatter={(v: number) =>
                    `${(v / 1000).toFixed(1)}k`
                  }
                  dx={-4}
                  width={48}
                />
                <Tooltip content={<ChartTooltip />} />

                {/* Gap area (demand exceeding supply) */}
                <Area
                  type="monotone"
                  dataKey="demand"
                  stroke="none"
                  fill="url(#gradGap)"
                  fillOpacity={1}
                  name="gap-area"
                  legendType="none"
                />

                {/* Supply area to mask out the non-gap portion */}
                <Area
                  type="monotone"
                  dataKey="supply"
                  stroke="none"
                  fill="#1E293B"
                  fillOpacity={1}
                  name="supply-mask"
                  legendType="none"
                />

                {/* Demand line */}
                <Line
                  type="monotone"
                  dataKey="demand"
                  stroke="#3B82F6"
                  strokeWidth={2.5}
                  dot={{ fill: '#3B82F6', r: 4, strokeWidth: 0 }}
                  activeDot={{
                    r: 6,
                    fill: '#3B82F6',
                    strokeWidth: 2,
                    stroke: '#0B1120',
                  }}
                  name="Demand"
                />

                {/* Supply line */}
                <Line
                  type="monotone"
                  dataKey="supply"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  dot={{ fill: '#10B981', r: 4, strokeWidth: 0 }}
                  activeDot={{
                    r: 6,
                    fill: '#10B981',
                    strokeWidth: 2,
                    stroke: '#0B1120',
                  }}
                  name="Supply"
                />

                {/* Capacity ceiling line */}
                <Line
                  type="monotone"
                  dataKey="capacity"
                  stroke="#F59E0B"
                  strokeWidth={1.5}
                  strokeDasharray="8 4"
                  dot={false}
                  activeDot={{
                    r: 4,
                    fill: '#F59E0B',
                    strokeWidth: 0,
                  }}
                  name="Capacity"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <ChartLegend />
        </section>

        {/* ---- Three-Column Section ------------------------------------ */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Scenario Comparison */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Layers className="h-4.5 w-4.5 text-blue-400" />
              <h2 className="text-base font-semibold text-slate-100">
                Scenario Comparison
              </h2>
            </div>

            <div className="space-y-3">
              {scenarios.map((scenario) => (
                <div
                  key={scenario.name}
                  className={`rounded-lg border p-4 transition-colors ${
                    scenario.active
                      ? `${scenarioBorderColors[scenario.name]} ${scenarioActiveBg[scenario.name]}`
                      : 'border-white/[0.06] bg-white/[0.02] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-200">
                        {scenario.name}
                      </span>
                      {scenario.active && (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-400">
                          Active
                        </span>
                      )}
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${riskStyles[scenario.risk]}`}
                    >
                      {scenario.risk} Risk
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500">
                        Revenue
                      </p>
                      <p className="mt-0.5 text-lg font-semibold text-slate-200">
                        {scenario.revenue}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500">
                        Margin
                      </p>
                      <p className="mt-0.5 text-lg font-semibold text-slate-200">
                        {scenario.margin}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Department Alignment */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Target className="h-4.5 w-4.5 text-violet-400" />
              <h2 className="text-base font-semibold text-slate-100">
                Department Alignment
              </h2>
            </div>

            <div className="space-y-5">
              {departments.map((dept) => (
                <div key={dept.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-200">
                      {dept.name}
                    </span>
                    <span
                      className={`text-sm font-semibold tabular-nums ${alignmentTextColor(dept.alignment)}`}
                    >
                      {dept.alignment}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/[0.06]">
                    <div
                      className={`h-2 rounded-full ${alignmentBarColor(dept.alignment)} transition-all duration-300`}
                      style={{ width: `${dept.alignment}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-white/[0.04] bg-white/[0.02] p-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                <p className="text-xs text-slate-400">
                  Overall alignment improved{' '}
                  <span className="font-medium text-emerald-400">+3.2%</span>{' '}
                  from last cycle
                </p>
              </div>
            </div>
          </section>

          {/* Action Items */}
          <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-amber-400" />
                <h2 className="text-base font-semibold text-slate-100">
                  Action Items
                </h2>
              </div>
              <button className="flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300">
                View all
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-2.5">
              {actionItems.map((item) => (
                <div
                  key={item.task}
                  className="rounded-lg border border-white/[0.04] bg-white/[0.02] p-3.5 transition-colors hover:border-white/[0.08]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-snug text-slate-200">
                      {item.task}
                    </p>
                    <span
                      className={`shrink-0 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${actionStatusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {item.assignee}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Due {item.due}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ---- Executive Summary --------------------------------------- */}
        <section className="rounded-xl border border-white/[0.06] bg-[#1E293B] p-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                  <FileText className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-100">
                    April 2026 S&OP Cycle Summary
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Executive overview and key highlights
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <p className="text-sm text-slate-300">
                    Revenue forecast of{' '}
                    <span className="font-medium text-slate-200">$4.8M</span>{' '}
                    exceeds plan by 14.3%, driven by strong Q2 demand in
                    Industrial and Electronics segments.
                  </p>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <p className="text-sm text-slate-300">
                    Demand-supply gap remains at{' '}
                    <span className="font-medium text-slate-200">2.3%</span>,
                    well within the 5% threshold. Procurement is aligning with
                    suppliers to close remaining gaps.
                  </p>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p className="text-sm text-slate-300">
                    Capacity constraints expected in May-June as demand
                    approaches ceiling. Operations team reviewing overtime and
                    outsourcing options.
                  </p>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <p className="text-sm text-slate-300">
                    Cross-functional consensus score of{' '}
                    <span className="font-medium text-slate-200">87%</span>{' '}
                    reflects strong alignment. Procurement alignment improving
                    with updated lead time data.
                  </p>
                </li>
              </ul>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-6 py-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Overall Status
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-400 ring-1 ring-inset ring-emerald-500/30">
                <CheckCircle className="h-4 w-4" />
                On Track
              </span>
              <div className="mt-2 text-center">
                <p className="text-xs text-slate-500">Next Review</p>
                <p className="mt-0.5 text-sm font-medium text-slate-300">
                  May 1, 2026
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
