'use client'

import { useState } from 'react'
import {
  Settings,
  Users,
  Bell,
  CreditCard,
  Shield,
  ChevronDown,
  Send,
  Pencil,
  Trash2,
  RotateCw,
  XCircle,
  Monitor,
  Smartphone,
  Clock,
  ArrowUpRight,
  Lock,
  KeyRound,
  ScrollText,
} from 'lucide-react'

/* ─── Types ──────────────────────────────────────────────────────────── */

type TabId = 'general' | 'team' | 'notifications' | 'billing' | 'security'

interface TabDef {
  id: TabId
  label: string
  icon: React.ElementType
}

interface TeamMember {
  name: string
  email: string
  role: 'Admin' | 'Manager' | 'Planner' | 'Viewer'
  status: 'Active' | 'Invited'
  lastActive: string
  isSelf: boolean
}

interface NotificationPref {
  id: string
  label: string
  enabled: boolean
}

interface AuditEntry {
  action: string
  date: string
  actor: string
}

/* ─── Mock Data ──────────────────────────────────────────────────────── */

const tabs: TabDef[] = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'security', label: 'Security', icon: Shield },
]

const teamMembers: TeamMember[] = [
  { name: 'Connor O\'Dea', email: 'connor@upscaledinc.com', role: 'Admin', status: 'Active', lastActive: 'Just now', isSelf: true },
  { name: 'Sarah Chen', email: 'sarah@upscaledinc.com', role: 'Manager', status: 'Active', lastActive: '2 hours ago', isSelf: false },
  { name: 'Mike Rodriguez', email: 'mike@upscaledinc.com', role: 'Planner', status: 'Active', lastActive: '1 day ago', isSelf: false },
  { name: 'Emily Watson', email: 'emily@upscaledinc.com', role: 'Planner', status: 'Active', lastActive: '3 hours ago', isSelf: false },
  { name: 'James Kim', email: 'james@upscaledinc.com', role: 'Viewer', status: 'Invited', lastActive: '\u2014', isSelf: false },
]

const defaultAlertPrefs: NotificationPref[] = [
  { id: 'stockout', label: 'Stockout Predictions', enabled: true },
  { id: 'supplier-delay', label: 'Supplier Delays', enabled: true },
  { id: 'forecast-drop', label: 'Forecast Accuracy Drops', enabled: true },
  { id: 'inventory-threshold', label: 'Inventory Threshold Alerts', enabled: true },
  { id: 'order-status', label: 'Order Status Updates', enabled: false },
  { id: 'system-maintenance', label: 'System Maintenance', enabled: false },
]

const defaultChannelPrefs: NotificationPref[] = [
  { id: 'in-app', label: 'In-App Notifications', enabled: true },
  { id: 'email', label: 'Email Notifications', enabled: true },
  { id: 'slack', label: 'Slack Integration', enabled: false },
  { id: 'sms', label: 'SMS Alerts', enabled: false },
]

const auditLog: AuditEntry[] = [
  { action: 'Password changed', date: 'Apr 10, 2026', actor: 'Connor O\'Dea' },
  { action: 'Team member invited', date: 'Apr 8, 2026', actor: 'Connor O\'Dea' },
  { action: 'Integration connected: Dynamics 365', date: 'Mar 28, 2026', actor: 'Connor O\'Dea' },
  { action: 'API key regenerated', date: 'Mar 15, 2026', actor: 'Sarah Chen' },
  { action: 'Role changed: Mike Rodriguez \u2192 Planner', date: 'Mar 10, 2026', actor: 'Connor O\'Dea' },
]

/* ─── Sub-components ─────────────────────────────────────────────────── */

function Toggle({
  enabled,
  onChange,
}: {
  enabled: boolean
  onChange: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E293B] ${
        enabled ? 'bg-accent-blue' : 'bg-white/[0.1]'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

function SelectField({
  label,
  value,
  options,
}: {
  label: string
  value: string
  options: string[]
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-text-secondary">{label}</label>
      <div className="relative">
        <select
          defaultValue={value}
          className="h-10 w-full appearance-none rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 pr-8 text-sm text-white outline-none transition-colors duration-150 focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25"
        >
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-[#1E293B] text-white">
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
      </div>
    </div>
  )
}

function InputField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-text-secondary">{label}</label>
      <input
        type="text"
        defaultValue={value}
        className="h-10 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 text-sm text-white outline-none transition-colors duration-150 focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25"
      />
    </div>
  )
}

function RoleBadge({ role }: { role: TeamMember['role'] }) {
  const styles: Record<typeof role, string> = {
    Admin: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Manager: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    Planner: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Viewer: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  }

  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${styles[role]}`}>
      {role}
    </span>
  )
}

function StatusDot({ status }: { status: TeamMember['status'] }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-1.5 w-1.5 rounded-full ${
        status === 'Active' ? 'bg-emerald-400' : 'bg-amber-400'
      }`} />
      <span className={`text-xs font-medium ${
        status === 'Active' ? 'text-emerald-400' : 'text-amber-400'
      }`}>
        {status}
      </span>
    </span>
  )
}

/* ─── Tab Content Components ─────────────────────────────────────────── */

function GeneralTab() {
  return (
    <div className="space-y-8">
      {/* Organization */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-5 text-sm font-semibold text-white">Organization</h3>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField label="Company Name" value="UPSCALED Inc." />
          <SelectField
            label="Industry"
            value="Wholesale Distribution"
            options={['Wholesale Distribution', 'Manufacturing', 'Retail', 'Healthcare', 'Automotive']}
          />
          <SelectField
            label="Primary Warehouse"
            value="Dallas, TX"
            options={['Dallas, TX', 'Chicago, IL', 'Atlanta, GA', 'Los Angeles, CA']}
          />
          <SelectField
            label="Timezone"
            value="America/Chicago (CST)"
            options={['America/Chicago (CST)', 'America/New_York (EST)', 'America/Los_Angeles (PST)', 'America/Denver (MST)']}
          />
        </div>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            className="rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-blue-hover"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Data Preferences */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-5 text-sm font-semibold text-white">Data Preferences</h3>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SelectField
            label="Currency"
            value="USD ($)"
            options={['USD ($)', 'EUR (\u20AC)', 'GBP (\u00A3)', 'CAD (C$)']}
          />
          <SelectField
            label="Date Format"
            value="MM/DD/YYYY"
            options={['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']}
          />
          <SelectField
            label="Default Forecast Horizon"
            value="90 days"
            options={['30 days', '60 days', '90 days', '180 days', '365 days']}
          />
          <SelectField
            label="Safety Stock Method"
            value="Statistical (recommended)"
            options={['Statistical (recommended)', 'Fixed Quantity', 'Service Level', 'Custom Formula']}
          />
        </div>
      </div>
    </div>
  )
}

function TeamTab() {
  return (
    <div className="space-y-6">
      {/* Invite */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-4 text-sm font-semibold text-white">Invite Team Member</h3>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="team@upscaledinc.com"
            className="h-10 flex-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 text-sm text-white placeholder-text-tertiary outline-none transition-colors duration-150 focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25"
          />
          <div className="relative">
            <select className="h-10 w-full appearance-none rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 pr-8 text-sm text-white outline-none transition-colors duration-150 focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25 sm:w-36">
              <option value="Admin" className="bg-[#1E293B]">Admin</option>
              <option value="Manager" className="bg-[#1E293B]">Manager</option>
              <option value="Planner" className="bg-[#1E293B]">Planner</option>
              <option value="Viewer" className="bg-[#1E293B]">Viewer</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          </div>
          <button
            type="button"
            className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-accent-blue px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-blue-hover"
          >
            <Send className="h-3.5 w-3.5" />
            Send Invite
          </button>
        </div>
      </div>

      {/* Team Table */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-4 text-sm font-semibold text-white">Team Members</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary">Name</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary">Email</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary">Role</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary">Status</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary">Last Active</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-text-tertiary">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {teamMembers.map((member) => (
                <tr key={member.email} className="transition-colors duration-150 hover:bg-white/[0.02]">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-blue/20 text-[10px] font-semibold text-accent-blue">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-white">{member.name}</span>
                      {member.isSelf && (
                        <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-text-tertiary">You</span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 font-mono text-xs text-text-secondary">{member.email}</td>
                  <td className="py-3"><RoleBadge role={member.role} /></td>
                  <td className="py-3"><StatusDot status={member.status} /></td>
                  <td className="py-3 text-xs text-text-tertiary">{member.lastActive}</td>
                  <td className="py-3 text-right">
                    {member.isSelf ? (
                      <span className="text-xs text-text-tertiary">\u2014</span>
                    ) : member.status === 'Active' ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-text-secondary transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
                        >
                          <Pencil className="h-3 w-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-400 transition-colors duration-150 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-3 w-3" />
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-text-secondary transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
                        >
                          <RotateCw className="h-3 w-3" />
                          Resend
                        </button>
                        <button
                          type="button"
                          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-400 transition-colors duration-150 hover:bg-red-500/10"
                        >
                          <XCircle className="h-3 w-3" />
                          Revoke
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function NotificationsTab() {
  const [alertPrefs, setAlertPrefs] = useState(defaultAlertPrefs)
  const [channelPrefs, setChannelPrefs] = useState(defaultChannelPrefs)

  const toggleAlert = (id: string) => {
    setAlertPrefs((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p))
    )
  }

  const toggleChannel = (id: string) => {
    setChannelPrefs((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p))
    )
  }

  return (
    <div className="space-y-6">
      {/* Alert Preferences */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-5 text-sm font-semibold text-white">Alert Preferences</h3>
        <div className="space-y-4">
          {alertPrefs.map((pref) => (
            <div key={pref.id} className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
              <span className="text-sm text-white">{pref.label}</span>
              <Toggle enabled={pref.enabled} onChange={() => toggleAlert(pref.id)} />
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Channels */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-5 text-sm font-semibold text-white">Delivery Channels</h3>
        <div className="space-y-4">
          {channelPrefs.map((pref) => (
            <div key={pref.id} className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="text-sm text-white">{pref.label}</span>
                {pref.id === 'slack' && !pref.enabled && (
                  <button
                    type="button"
                    className="rounded-md bg-accent-blue/10 px-2 py-0.5 text-[11px] font-medium text-accent-blue transition-colors duration-150 hover:bg-accent-blue/20"
                  >
                    Connect Slack
                  </button>
                )}
                {pref.id === 'sms' && !pref.enabled && (
                  <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-400">
                    Premium feature
                  </span>
                )}
              </div>
              <Toggle enabled={pref.enabled} onChange={() => toggleChannel(pref.id)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function BillingTab() {
  const skuUsed = 12847
  const skuLimit = 50000
  const skuPercentage = Math.round((skuUsed / skuLimit) * 100)

  const whUsed = 3
  const whLimit = 5
  const whPercentage = Math.round((whUsed / whLimit) * 100)

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">Current Plan</h3>
              <span className="rounded-full bg-accent-blue/15 px-2.5 py-0.5 text-xs font-semibold text-accent-blue">
                Professional
              </span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">
              $1,299<span className="text-sm font-normal text-text-tertiary">/month</span>
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {/* SKU Limit */}
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-text-secondary">SKU Limit</span>
              <span className="text-xs text-text-tertiary">
                {skuUsed.toLocaleString()} / {skuLimit.toLocaleString()} SKUs used
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-accent-blue transition-all duration-500"
                style={{ width: `${skuPercentage}%` }}
              />
            </div>
          </div>

          {/* Warehouses */}
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-text-secondary">Warehouses</span>
              <span className="text-xs text-text-tertiary">
                {whUsed} / {whLimit} used
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-accent-emerald transition-all duration-500"
                style={{ width: `${whPercentage}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-baseline justify-between border-t border-white/[0.06] pt-5">
          <div className="flex items-center gap-1.5 text-xs text-text-tertiary">
            <Clock className="h-3.5 w-3.5" />
            Next billing date: May 1, 2026
          </div>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-blue-hover"
          >
            <ArrowUpRight className="h-4 w-4" />
            Upgrade to Enterprise
          </button>
          <button
            type="button"
            className="text-xs font-medium text-red-400 transition-colors duration-150 hover:text-red-300"
          >
            Cancel Subscription
          </button>
        </div>
      </div>

      {/* Payment Method */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-4 text-sm font-semibold text-white">Payment Method</h3>
        <div className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-12 items-center justify-center rounded-md bg-blue-600/20">
              <CreditCard className="h-4 w-4 text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Visa ending in 4242</p>
              <p className="text-xs text-text-tertiary">Expires 12/2027</p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:border-white/[0.14] hover:bg-white/[0.06]"
          >
            Update Payment Method
          </button>
        </div>
      </div>
    </div>
  )
}

function SecurityTab() {
  return (
    <div className="space-y-6">
      {/* Authentication */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-5 text-sm font-semibold text-white">Authentication</h3>
        <div className="space-y-4">
          {/* Password */}
          <div className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06]">
                <Lock className="h-4 w-4 text-text-tertiary" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Password</p>
                <p className="text-xs text-text-tertiary">Last changed 45 days ago</p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:border-white/[0.14] hover:bg-white/[0.06]"
            >
              Change Password
            </button>
          </div>

          {/* 2FA */}
          <div className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06]">
                <KeyRound className="h-4 w-4 text-text-tertiary" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
                <p className="text-xs text-text-tertiary">Not enabled</p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-lg bg-accent-blue px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-accent-blue-hover"
            >
              Enable 2FA
            </button>
          </div>
        </div>
      </div>

      {/* Sessions */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <h3 className="mb-5 text-sm font-semibold text-white">Sessions</h3>
        <div className="space-y-3">
          {/* Current Session */}
          <div className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06]">
                <Monitor className="h-4 w-4 text-text-tertiary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-white">MacBook Pro \u2014 Chrome \u2014 Dallas, TX</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                    <span className="h-1 w-1 rounded-full bg-emerald-400" />
                    Active now
                  </span>
                </div>
                <p className="text-xs text-text-tertiary">Current session</p>
              </div>
            </div>
          </div>

          {/* Other Session */}
          <div className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06]">
                <Smartphone className="h-4 w-4 text-text-tertiary" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">iPhone 15 \u2014 Safari \u2014 Dallas, TX</p>
                <p className="text-xs text-text-tertiary">2 days ago</p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-red-400 transition-colors duration-150 hover:border-red-500/30 hover:bg-red-500/10"
            >
              Revoke
            </button>
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="rounded-xl border border-white/[0.08] bg-[#1E293B] p-6">
        <div className="mb-4 flex items-center gap-2">
          <ScrollText className="h-4 w-4 text-text-tertiary" />
          <h3 className="text-sm font-semibold text-white">Audit Log</h3>
        </div>
        <div className="space-y-0">
          {auditLog.map((entry, i) => (
            <div
              key={i}
              className={`flex items-center justify-between py-3 ${
                i < auditLog.length - 1 ? 'border-b border-white/[0.04]' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-text-tertiary" />
                <span className="text-sm text-white">{entry.action}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-text-tertiary">{entry.date}</span>
                <span className="text-xs text-text-secondary">{entry.actor}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>('general')

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralTab />
      case 'team':
        return <TeamTab />
      case 'notifications':
        return <NotificationsTab />
      case 'billing':
        return <BillingTab />
      case 'security':
        return <SecurityTab />
    }
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10">
            <Settings className="h-5 w-5 text-accent-blue" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Settings</h1>
            <p className="text-sm text-text-secondary">
              Manage your organization, team, and platform preferences
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-white/[0.06]">
        <nav className="-mb-px flex gap-1 overflow-x-auto" aria-label="Settings tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'border-accent-blue text-accent-blue'
                    : 'border-transparent text-text-secondary hover:border-white/[0.1] hover:text-white'
                }`}
                aria-selected={isActive}
                role="tab"
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  )
}
