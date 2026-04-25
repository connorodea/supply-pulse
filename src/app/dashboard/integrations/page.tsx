'use client'

import { useState } from 'react'
import {
  Plug,
  Search,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  Settings,
  Unplug,
  Key,
  Webhook,
  FileText,
  Radio,
} from 'lucide-react'

/* ─── Types ──────────────────────────────────────────────────────────── */

interface ConnectedIntegration {
  id: string
  name: string
  connectedSince: string
  status: 'Healthy' | 'Degraded' | 'Error'
  lastSync: string
  recordsSynced: string
  icon: string
  iconBg: string
}

interface AvailableIntegration {
  id: string
  name: string
  category: string
  description: string
  icon: string
  iconBg: string
  iconText: string
}

/* ─── Mock Data ──────────────────────────────────────────────────────── */

const connectedIntegrations: ConnectedIntegration[] = [
  {
    id: 'dynamics365',
    name: 'Microsoft Dynamics 365',
    connectedSince: 'Mar 2026',
    status: 'Healthy',
    lastSync: '2 min ago',
    recordsSynced: '14,302',
    icon: 'D',
    iconBg: '#3B82F6',
  },
  {
    id: 'quickbooks',
    name: 'QuickBooks Online',
    connectedSince: 'Jan 2026',
    status: 'Healthy',
    lastSync: '15 min ago',
    recordsSynced: '2,847',
    icon: 'Q',
    iconBg: '#10B981',
  },
]

const availableIntegrations: AvailableIntegration[] = [
  {
    id: 'netsuite',
    name: 'Oracle NetSuite',
    category: 'ERP',
    description: 'Full ERP sync with inventory, orders, and financials',
    icon: 'N',
    iconBg: '#6366F1',
    iconText: 'white',
  },
  {
    id: 'sap',
    name: 'SAP Business One',
    category: 'ERP',
    description: 'Connect SAP B1 for manufacturing and distribution',
    icon: 'S',
    iconBg: '#0EA5E9',
    iconText: 'white',
  },
  {
    id: 'sage',
    name: 'Sage Intacct',
    category: 'Accounting',
    description: 'Financial data sync for planning and budgeting',
    icon: 'S',
    iconBg: '#10B981',
    iconText: 'white',
  },
  {
    id: 'acumatica',
    name: 'Acumatica',
    category: 'ERP',
    description: 'Cloud ERP integration for distribution',
    icon: 'A',
    iconBg: '#F59E0B',
    iconText: 'white',
  },
  {
    id: 'epicor',
    name: 'Epicor Prophet 21',
    category: 'ERP',
    description: 'Distribution-focused ERP integration',
    icon: 'E',
    iconBg: '#EF4444',
    iconText: 'white',
  },
  {
    id: 'shipstation',
    name: 'ShipStation',
    category: 'Shipping',
    description: 'Shipping and fulfillment data sync',
    icon: 'S',
    iconBg: '#84CC16',
    iconText: 'white',
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'CRM',
    description: 'Sales pipeline and customer data integration',
    icon: 'S',
    iconBg: '#0EA5E9',
    iconText: 'white',
  },
  {
    id: 'shopify',
    name: 'Shopify',
    category: 'E-commerce',
    description: 'E-commerce orders and product sync',
    icon: 'S',
    iconBg: '#84CC16',
    iconText: 'white',
  },
]

/* ─── Sub-components ─────────────────────────────────────────────────── */

function StatusBadge({ status }: { status: ConnectedIntegration['status'] }) {
  const styles: Record<typeof status, string> = {
    Healthy: 'bg-emerald-500/15 text-emerald-400',
    Degraded: 'bg-amber-500/15 text-amber-400',
    Error: 'bg-red-500/15 text-red-400',
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${
        status === 'Healthy' ? 'bg-emerald-400' :
        status === 'Degraded' ? 'bg-amber-400' : 'bg-red-400'
      }`} />
      {status}
    </span>
  )
}

function CategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    ERP: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Accounting: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Shipping: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    CRM: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    'E-commerce': 'bg-lime-500/10 text-lime-400 border-lime-500/20',
  }

  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${styles[category] ?? 'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}>
      {category}
    </span>
  )
}

function ConnectedCard({ integration }: { integration: ConnectedIntegration }) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6 transition-colors duration-200 hover:border-white/[0.14]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
            style={{ backgroundColor: integration.iconBg }}
          >
            {integration.icon}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{integration.name}</h3>
            <p className="text-xs text-text-tertiary">Connected since {integration.connectedSince}</p>
          </div>
        </div>
        <StatusBadge status={integration.status} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-text-tertiary">Last sync</p>
          <div className="mt-0.5 flex items-center gap-1.5">
            <RefreshCw className="h-3 w-3 text-text-tertiary" />
            <p className="text-sm font-medium text-white">{integration.lastSync}</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-text-tertiary">Records synced</p>
          <p className="mt-0.5 text-sm font-medium text-white">{integration.recordsSynced}</p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-white/[0.06] pt-5">
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:border-white/[0.14] hover:bg-white/[0.06]"
        >
          <Settings className="h-3.5 w-3.5" />
          Configure
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-red-400 transition-colors duration-150 hover:border-red-500/30 hover:bg-red-500/10"
        >
          <Unplug className="h-3.5 w-3.5" />
          Disconnect
        </button>
      </div>
    </div>
  )
}

function AvailableCard({ integration }: { integration: AvailableIntegration }) {
  return (
    <div className="group rounded-xl border border-white/[0.08] bg-[#1E293B] p-5 transition-all duration-200 hover:border-white/[0.14]">
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
          style={{ backgroundColor: integration.iconBg, color: integration.iconText }}
        >
          {integration.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-white">{integration.name}</h3>
          </div>
          <div className="mt-1">
            <CategoryBadge category={integration.category} />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-text-tertiary">
            {integration.description}
          </p>
        </div>
      </div>
      <button
        type="button"
        className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-accent-blue/30 bg-accent-blue/10 px-3 py-2 text-xs font-medium text-accent-blue transition-colors duration-150 hover:border-accent-blue/50 hover:bg-accent-blue/20"
      >
        <Plug className="h-3.5 w-3.5" />
        Connect
      </button>
    </div>
  )
}

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function IntegrationsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [copied, setCopied] = useState(false)

  const filteredIntegrations = availableIntegrations.filter((integration) =>
    integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    integration.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCopyApiKey = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const apiUsage = 12847
  const apiLimit = 50000
  const apiPercentage = Math.round((apiUsage / apiLimit) * 100)

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10">
            <Plug className="h-5 w-5 text-accent-blue" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Integrations</h1>
            <p className="text-sm text-text-secondary">
              Connect your ERP, accounting, and warehouse systems
            </p>
          </div>
        </div>
      </div>

      {/* Connected Integrations */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <h2 className="text-base font-semibold text-white">Connected</h2>
          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-xs font-medium text-text-tertiary">
            {connectedIntegrations.length}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {connectedIntegrations.map((integration) => (
            <ConnectedCard key={integration.id} integration={integration} />
          ))}
        </div>
      </section>

      {/* Available Integrations */}
      <section>
        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold text-white">Available Integrations</h2>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search integrations..."
              className="h-9 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] pl-9 pr-3 text-sm text-white placeholder-text-tertiary outline-none transition-colors duration-150 focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25 sm:w-64"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filteredIntegrations.map((integration) => (
            <AvailableCard key={integration.id} integration={integration} />
          ))}
        </div>
        {filteredIntegrations.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] py-16">
            <Search className="h-8 w-8 text-text-tertiary" />
            <p className="mt-3 text-sm font-medium text-white">No integrations found</p>
            <p className="mt-1 text-xs text-text-tertiary">Try a different search term</p>
          </div>
        )}
      </section>

      {/* API & Webhooks Panel */}
      <section className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <div className="mb-6 flex items-center gap-2">
          <Key className="h-5 w-5 text-accent-blue" />
          <h2 className="text-base font-semibold text-white">API & Webhooks</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* API Key */}
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                API Key
              </label>
              <div className="flex items-center gap-2">
                <div className="flex h-9 flex-1 items-center rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 font-mono text-sm text-text-secondary">
                  sk_live_••••••••••••••3f8a
                </div>
                <button
                  type="button"
                  onClick={handleCopyApiKey}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-text-secondary transition-colors duration-150 hover:border-white/[0.14] hover:text-white"
                  aria-label="Copy API key"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <button
                type="button"
                className="mt-2 text-xs font-medium text-accent-blue transition-colors duration-150 hover:text-accent-blue-hover"
              >
                Generate New Key
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                Webhook URL
              </label>
              <input
                type="url"
                placeholder="https://your-domain.com/webhooks/supplypulse"
                className="h-9 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 text-sm text-white placeholder-text-tertiary outline-none transition-colors duration-150 focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25"
              />
            </div>
          </div>

          {/* API Usage */}
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                API Usage This Month
              </label>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-white">
                  {apiUsage.toLocaleString()}
                </span>
                <span className="text-sm text-text-tertiary">
                  / {apiLimit.toLocaleString()} calls
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-accent-blue transition-all duration-500"
                  style={{ width: `${apiPercentage}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-text-tertiary">{apiPercentage}% of monthly limit used</p>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs font-medium text-accent-blue transition-colors duration-150 hover:text-accent-blue-hover"
              >
                <FileText className="h-3.5 w-3.5" />
                API Documentation
                <ExternalLink className="h-3 w-3" />
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs font-medium text-accent-blue transition-colors duration-150 hover:text-accent-blue-hover"
              >
                <Radio className="h-3.5 w-3.5" />
                Webhook Events
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
