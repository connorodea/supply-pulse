'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Brain,
  RefreshCw,
  BarChart3,
  ClipboardCheck,
  Users,
  Megaphone,
  Upload,
  Plug,
  Settings,
  X,
  Menu,
} from 'lucide-react';

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

const navigation: NavSection[] = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'PLANNING',
    items: [
      { label: 'Demand Forecasting', href: '/dashboard/demand', icon: Brain },
      { label: 'Replenishment', href: '/dashboard/replenishment', icon: RefreshCw },
    ],
  },
  {
    title: 'ANALYTICS',
    items: [
      { label: 'Inventory Analysis', href: '/dashboard/inventory', icon: BarChart3 },
      { label: 'Supplier Performance', href: '/dashboard/suppliers', icon: ClipboardCheck },
    ],
  },
  {
    title: 'OPERATIONS',
    items: [
      { label: 'S&OP Planning', href: '/dashboard/siop', icon: Users },
      { label: 'Promotions', href: '/dashboard/promotions', icon: Megaphone },
    ],
  },
  {
    title: 'DATA',
    items: [
      { label: 'Import Data', href: '/dashboard/import', icon: Upload },
      { label: 'Integrations', href: '/dashboard/integrations', icon: Plug },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0F172A]">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-white/[0.06] px-6">
        <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-accent-blue">
          <div className="pulse-dot h-2 w-2 rounded-full bg-white" />
        </div>
        <span className="text-lg font-semibold tracking-tight text-white">
          SupplyPulse
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navigation.map((section) => (
          <div key={section.title} className="mb-6">
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-text-tertiary">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                        active
                          ? 'border-l-2 border-accent-blue bg-accent-blue/[0.08] text-accent-blue'
                          : 'border-l-2 border-transparent text-text-secondary hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`h-[18px] w-[18px] shrink-0 ${
                          active
                            ? 'text-accent-blue'
                            : 'text-text-tertiary group-hover:text-text-secondary'
                        }`}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/[0.06] px-3 py-4">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors duration-150 hover:bg-white/[0.04] hover:text-white"
        >
          <Settings className="h-[18px] w-[18px] text-text-tertiary" />
          Settings
        </Link>
        <div className="mt-3 flex items-center gap-3 px-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-blue/20 text-xs font-semibold text-accent-blue">
            CO
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">Connor O.</p>
            <p className="truncate text-xs text-text-tertiary">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-dark text-white lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[280px] transform transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-text-secondary hover:text-white"
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden w-[280px] shrink-0 lg:block">
        <div className="fixed inset-y-0 left-0 w-[280px] border-r border-white/[0.06]">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
