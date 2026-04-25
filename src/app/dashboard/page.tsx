'use client';

import {
  TrendingUp,
  TrendingDown,
  Package,
  Target,
  ShoppingCart,
  AlertTriangle,
  AlertCircle,
  Info,
  ArrowUpRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

/* ------------------------------------------------------------------ */
/* Mock data                                                           */
/* ------------------------------------------------------------------ */

const demandData = [
  { month: 'Apr', forecast: 4200, actual: 4050 },
  { month: 'May', forecast: 4800, actual: 4720 },
  { month: 'Jun', forecast: 5100, actual: 5340 },
  { month: 'Jul', forecast: 5600, actual: 5480 },
  { month: 'Aug', forecast: 5200, actual: 5150 },
  { month: 'Sep', forecast: 4900, actual: 4820 },
  { month: 'Oct', forecast: 5400, actual: 5380 },
  { month: 'Nov', forecast: 6200, actual: 6100 },
  { month: 'Dec', forecast: 7100, actual: 7250 },
  { month: 'Jan', forecast: 5800, actual: 5620 },
  { month: 'Feb', forecast: 5300, actual: 5290 },
  { month: 'Mar', forecast: 5600, actual: 5530 },
];

const inventoryHealthData = [
  { name: 'Healthy', value: 65, color: '#10B981' },
  { name: 'Overstock', value: 20, color: '#F59E0B' },
  { name: 'At Risk', value: 10, color: '#3B82F6' },
  { name: 'Dead Stock', value: 5, color: '#EF4444' },
];

const alerts = [
  {
    id: 1,
    severity: 'critical' as const,
    message: 'SKU-4521 stockout predicted in 3 days',
    time: '12 min ago',
  },
  {
    id: 2,
    severity: 'warning' as const,
    message: 'Supplier DelayTech lead time increased 40%',
    time: '1 hr ago',
  },
  {
    id: 3,
    severity: 'warning' as const,
    message: 'Warehouse B approaching 95% capacity',
    time: '2 hrs ago',
  },
  {
    id: 4,
    severity: 'info' as const,
    message: 'Q2 demand forecast updated — 12% increase',
    time: '4 hrs ago',
  },
  {
    id: 5,
    severity: 'info' as const,
    message: 'New supplier onboarded: GlobalParts Inc.',
    time: '6 hrs ago',
  },
];

const topSkus = [
  { sku: 'SKU-1024', product: 'Industrial Bearing Kit', revenue: '$284,200', growth: '+18.4%' },
  { sku: 'SKU-0892', product: 'Hydraulic Pump Assembly', revenue: '$198,750', growth: '+14.2%' },
  { sku: 'SKU-2156', product: 'Precision Valve Set', revenue: '$167,300', growth: '+11.8%' },
  { sku: 'SKU-0341', product: 'Steel Flange Connector', revenue: '$142,600', growth: '+9.6%' },
  { sku: 'SKU-1877', product: 'Carbon Filter Module', revenue: '$128,900', growth: '+7.3%' },
];

/* ------------------------------------------------------------------ */
/* Sub-components                                                      */
/* ------------------------------------------------------------------ */

function KpiCard({
  title,
  value,
  change,
  changeLabel,
  positive,
  icon: Icon,
  iconColor,
}: {
  title: string;
  value: string;
  change: string;
  changeLabel: string;
  positive: boolean;
  icon: React.ElementType;
  iconColor: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6 transition-colors duration-200 hover:border-white/[0.14]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">{value}</p>
        </div>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${iconColor}15` }}
        >
          <Icon className="h-5 w-5" style={{ color: iconColor }} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5">
        {positive ? (
          <TrendingUp className="h-3.5 w-3.5 text-accent-emerald" />
        ) : (
          <TrendingDown className="h-3.5 w-3.5 text-accent-emerald" />
        )}
        <span className="text-sm font-medium text-accent-emerald">{change}</span>
        <span className="text-sm text-text-tertiary">{changeLabel}</span>
      </div>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: 'critical' | 'warning' | 'info' }) {
  const styles = {
    critical: 'bg-accent-red/15 text-accent-red',
    warning: 'bg-accent-amber/15 text-accent-amber',
    info: 'bg-accent-blue/15 text-accent-blue',
  };

  const icons = {
    critical: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const Icon = icons[severity];

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${styles[severity]}`}>
      <Icon className="h-3 w-3" />
      {severity}
    </span>
  );
}

/* Custom Recharts tooltip */
function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload) return null;
  return (
    <div className="rounded-lg border border-white/[0.08] bg-[#1E293B] px-3 py-2 shadow-xl shadow-black/30">
      <p className="mb-1 text-xs font-medium text-text-primary">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs text-text-secondary">
          <span className="inline-block h-2 w-2 rounded-full mr-1.5" style={{ backgroundColor: entry.color }} />
          {entry.name}: {entry.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Welcome back, Connor
        </h1>
        <p className="mt-1 text-sm text-text-secondary">{today}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Forecast Accuracy"
          value="96.2%"
          change="+2.1%"
          changeLabel="from last month"
          positive={true}
          icon={Target}
          iconColor="#3B82F6"
        />
        <KpiCard
          title="Inventory Value"
          value="$12.4M"
          change="-8.3%"
          changeLabel="from last month"
          positive={false}
          icon={Package}
          iconColor="#10B981"
        />
        <KpiCard
          title="Fill Rate"
          value="98.7%"
          change="+0.4%"
          changeLabel="from last month"
          positive={true}
          icon={ShoppingCart}
          iconColor="#F59E0B"
        />
        <KpiCard
          title="Stockout Risk"
          value="23 SKUs"
          change="-12"
          changeLabel="from last month"
          positive={false}
          icon={AlertTriangle}
          iconColor="#EF4444"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Demand vs Actual chart */}
        <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">Demand vs Actual</h3>
              <p className="mt-0.5 text-sm text-text-tertiary">12-month forecast performance</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-text-secondary">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent-blue" />
                Forecast
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent-emerald" />
                Actual
              </span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demandData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="forecast"
                  name="Forecast"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  fill="url(#gradForecast)"
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  name="Actual"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#gradActual)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inventory Health donut */}
        <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-white">Inventory Health</h3>
            <p className="mt-0.5 text-sm text-text-tertiary">SKU distribution by status</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="h-56 w-56 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={inventoryHealthData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {inventoryHealthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [`${value}%`, name]}
                    contentStyle={{
                      backgroundColor: '#1E293B',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    }}
                    itemStyle={{ color: '#94A3B8', fontSize: '12px' }}
                    labelStyle={{ color: '#F8FAFC', fontWeight: 500, fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {inventoryHealthData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <div>
                    <p className="text-sm font-medium text-text-primary">{item.name}</p>
                    <p className="text-xs text-text-tertiary">{item.value}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Recent Alerts */}
        <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Recent Alerts</h3>
            <button
              type="button"
              className="flex items-center gap-1 text-xs font-medium text-accent-blue transition-colors duration-150 hover:text-accent-blue-hover"
            >
              View all
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 rounded-lg border border-white/[0.04] bg-white/[0.02] p-3 transition-colors duration-150 hover:border-white/[0.08]"
              >
                <SeverityBadge severity={alert.severity} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-text-primary">{alert.message}</p>
                  <p className="mt-0.5 text-xs text-text-tertiary">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing SKUs */}
        <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Top Performing SKUs</h3>
            <button
              type="button"
              className="flex items-center gap-1 text-xs font-medium text-accent-blue transition-colors duration-150 hover:text-accent-blue-hover"
            >
              View all
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary">
                    SKU
                  </th>
                  <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary">
                    Product
                  </th>
                  <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-text-tertiary">
                    Revenue
                  </th>
                  <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-text-tertiary">
                    Growth
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {topSkus.map((sku) => (
                  <tr
                    key={sku.sku}
                    className="transition-colors duration-150 hover:bg-white/[0.02]"
                  >
                    <td className="py-3 font-mono text-sm text-accent-blue">
                      {sku.sku}
                    </td>
                    <td className="py-3 text-sm text-text-primary">{sku.product}</td>
                    <td className="py-3 text-right text-sm font-medium text-text-primary">
                      {sku.revenue}
                    </td>
                    <td className="py-3 text-right text-sm font-medium text-accent-emerald">
                      {sku.growth}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
