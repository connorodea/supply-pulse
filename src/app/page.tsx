import Link from 'next/link'
import {
  Activity,
  Brain,
  RefreshCw,
  BarChart3,
  ClipboardCheck,
  Users,
  Megaphone,
  Check,
  X,
  ArrowRight,
  Zap,
  Shield,
  Globe,
} from 'lucide-react'
import Navbar from '@/components/navbar'
import CTAForm from '@/components/cta-form'

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const features = [
  {
    icon: Brain,
    title: 'AI Demand Forecasting',
    description:
      'Machine learning models that analyze historical data, seasonality, and market signals to predict demand with 96%+ accuracy.',
  },
  {
    icon: RefreshCw,
    title: 'Smart Replenishment',
    description:
      'Automated purchase order recommendations based on lead times, safety stock levels, and real-time demand shifts.',
  },
  {
    icon: BarChart3,
    title: 'Inventory Analytics',
    description:
      'Live dashboards for stock health, turnover rates, dead stock identification, and ABC/XYZ classification.',
  },
  {
    icon: ClipboardCheck,
    title: 'Supplier Scorecards',
    description:
      'Track on-time delivery, quality, and cost performance across your entire supplier base with automated grading.',
  },
  {
    icon: Users,
    title: 'S&OP Planning',
    description:
      'Collaborative sales and operations planning with scenario modeling, consensus forecasting, and executive dashboards.',
  },
  {
    icon: Megaphone,
    title: 'Promotion Planning',
    description:
      'Model promotional lift, cannibalization effects, and inventory requirements before committing marketing spend.',
  },
]

const comparisonRows = [
  { feature: 'Setup time', us: 'Days', them: 'Months' },
  { feature: 'Pricing', us: 'Transparent', them: 'Sales-gated' },
  { feature: 'Forecasting', us: 'Modern AI', them: 'Basic algorithms' },
  { feature: 'Onboarding', us: 'Self-serve', them: '12-week implementation' },
  { feature: 'Dashboards', us: 'Real-time', them: 'Static reports' },
  { feature: 'Architecture', us: 'API-first', them: 'Closed system' },
]

const metrics = [
  { value: '10-30%', label: 'Inventory Reduction' },
  { value: '96%+', label: 'Forecast Accuracy' },
  { value: '50-70%', label: 'Faster Planning Cycles' },
  { value: '< 1 Week', label: 'To Go Live' },
]

const tiers = [
  {
    name: 'Starter',
    price: '$499',
    period: '/mo',
    description: 'For growing distributors getting started with demand planning.',
    features: [
      'Up to 5,000 SKUs',
      '1 warehouse',
      'Demand forecasting',
      'Inventory analytics',
      'Email support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$1,299',
    period: '/mo',
    description: 'For mid-market teams ready to optimize their entire supply chain.',
    features: [
      'Up to 50,000 SKUs',
      '5 warehouses',
      'Everything in Starter',
      'Replenishment planning',
      'Supplier scorecards',
      'S&OP planning',
      'API access',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations with complex, multi-site supply chains.',
    features: [
      'Unlimited SKUs',
      'Unlimited warehouses',
      'Everything in Professional',
      'Custom integrations',
      'Dedicated success manager',
      'SLA guarantee',
      'On-premise option',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const socialProofCompanies = [
  'Meridian Supply Co.',
  'Atlas Distribution',
  'NovaParts Global',
  'Precision Logistics',
  'ClearPath MFG',
  'Summit Wholesale',
]

const footerNav = {
  Product: ['Features', 'Pricing', 'Integrations', 'API Docs', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  Resources: ['Documentation', 'Guides', 'Case Studies', 'Webinars', 'Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Security', 'GDPR'],
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* ---- Hero ------------------------------------------------- */}
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
          {/* Background effects */}
          <div className="hero-glow pointer-events-none absolute inset-0" />
          <div className="hero-grid pointer-events-none absolute inset-0" />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
              {/* Left column — copy */}
              <div className="max-w-2xl">
                <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-accent-blue/20 bg-accent-blue/5 px-4 py-1.5">
                  <Zap className="h-3.5 w-3.5 text-accent-blue" />
                  <span className="text-xs font-medium tracking-wide text-accent-blue">
                    AI-Powered Supply Chain Planning
                  </span>
                </div>

                <h1 className="animate-fade-in-up-delay-1 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    Supply Chain Intelligence,
                  </span>
                  <br />
                  <span className="text-text-primary">
                    Without the Enterprise Price Tag
                  </span>
                </h1>

                <p className="animate-fade-in-up-delay-2 mt-6 max-w-lg text-lg leading-relaxed text-text-secondary">
                  AI-powered demand forecasting, inventory optimization, and supplier
                  management that sets up in days, not months. Built for teams who
                  move fast.
                </p>

                <div className="animate-fade-in-up-delay-3 mt-10 flex flex-wrap gap-4">
                  <Link
                    href="/dashboard"
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent-blue px-6 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all duration-200 hover:bg-accent-blue-hover hover:shadow-accent-blue/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Start Free Trial
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#features"
                    className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-surface/50 px-6 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-text-tertiary hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Watch Demo
                  </a>
                </div>
              </div>

              {/* Right column — dashboard mockup */}
              <div className="float-animation hidden lg:block">
                <div className="gradient-border rounded-2xl p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500/60" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                    <div className="h-3 w-3 rounded-full bg-green-500/60" />
                    <span className="ml-3 font-mono text-xs text-text-tertiary">
                      supplypulse.app/dashboard
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <KPICard
                      label="Forecast Accuracy"
                      value="96.2%"
                      trend="+2.1%"
                      positive
                    />
                    <KPICard
                      label="Inventory Savings"
                      value="$2.4M"
                      trend="+18%"
                      positive
                    />
                    <KPICard
                      label="Fill Rate"
                      value="98.7%"
                      trend="+0.9%"
                      positive
                    />
                  </div>

                  {/* Mini chart area */}
                  <div className="mt-4 rounded-xl border border-border-subtle bg-background/50 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-medium text-text-secondary">
                        Demand Forecast vs Actuals
                      </span>
                      <span className="font-mono text-xs text-accent-emerald">
                        Live
                      </span>
                    </div>
                    <div className="flex h-20 items-end gap-1.5">
                      {[40, 55, 45, 60, 52, 70, 65, 75, 68, 82, 78, 90].map(
                        (h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-sm bg-accent-blue/30 transition-all"
                            style={{ height: `${h}%` }}
                          />
                        )
                      )}
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span className="font-mono text-[10px] text-text-tertiary">
                        Jan
                      </span>
                      <span className="font-mono text-[10px] text-text-tertiary">
                        Dec
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Social Proof ----------------------------------------- */}
        <section className="border-y border-border-subtle bg-surface/30 py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <p className="mb-8 text-center text-sm font-medium text-text-tertiary">
              Trusted by 500+ distributors and manufacturers
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {socialProofCompanies.map((name) => (
                <div
                  key={name}
                  className="flex h-8 items-center rounded-full border border-border-subtle bg-surface px-5"
                >
                  <span className="text-xs font-medium tracking-wide text-text-tertiary">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Features --------------------------------------------- */}
        <section id="features" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-accent-blue">
                Capabilities
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                Everything you need to master your supply chain
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                From demand sensing to supplier management, SupplyPulse covers the
                full planning lifecycle.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="card-glow group rounded-2xl border border-border bg-surface p-6 transition-all duration-200"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/10 transition-colors duration-200 group-hover:bg-accent-blue/20">
                    <f.icon className="h-5 w-5 text-accent-blue" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-text-primary">
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Comparison ------------------------------------------- */}
        <section id="integrations" className="border-y border-border-subtle bg-surface/30 py-24 lg:py-32">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-accent-emerald">
                Why Switch
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                Why Teams Switch to SupplyPulse
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                Legacy tools were built for a different era. See how a modern
                approach changes everything.
              </p>
            </div>

            <div className="mt-16 overflow-hidden rounded-2xl border border-border bg-surface">
              {/* Table header */}
              <div className="grid grid-cols-3 border-b border-border bg-surface-elevated px-6 py-4">
                <span className="text-sm font-medium text-text-tertiary">
                  Capability
                </span>
                <span className="text-center text-sm font-semibold text-accent-blue">
                  SupplyPulse
                </span>
                <span className="text-center text-sm font-medium text-text-tertiary">
                  Legacy Tools
                </span>
              </div>
              {/* Table rows */}
              {comparisonRows.map((row, i) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-3 items-center px-6 py-4 ${
                    i < comparisonRows.length - 1 ? 'border-b border-border-subtle' : ''
                  }`}
                >
                  <span className="text-sm font-medium text-text-primary">
                    {row.feature}
                  </span>
                  <div className="flex items-center justify-center gap-2">
                    <Check className="h-4 w-4 text-accent-emerald" />
                    <span className="text-sm text-accent-emerald">{row.us}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <X className="h-4 w-4 text-red-400/70" />
                    <span className="text-sm text-text-tertiary">{row.them}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Metrics ---------------------------------------------- */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-accent-blue">
                Results
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                Real impact, measured in real numbers
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-border bg-surface p-8 text-center"
                >
                  <p className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text font-mono text-4xl font-bold tracking-tight text-transparent">
                    {m.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-text-secondary">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Pricing ---------------------------------------------- */}
        <section id="pricing" className="border-y border-border-subtle bg-surface/30 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-accent-blue">
                Pricing
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                Transparent pricing, no surprises
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                Start free for 14 days. No credit card required. Scale as you grow.
              </p>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {tiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-200 ${
                    tier.popular
                      ? 'border-accent-blue bg-surface shadow-lg shadow-accent-blue/5'
                      : 'border-border bg-surface hover:border-border/80'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center rounded-full bg-accent-blue px-3 py-1 text-xs font-semibold text-white">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-text-primary">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {tier.description}
                    </p>
                  </div>

                  <div className="mb-8">
                    <span className="text-4xl font-bold tracking-tight text-text-primary">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-base text-text-tertiary">
                        {tier.period}
                      </span>
                    )}
                  </div>

                  <ul className="mb-8 flex-1 space-y-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald" />
                        <span className="text-sm text-text-secondary">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/dashboard"
                    className={`flex h-11 items-center justify-center rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      tier.popular
                        ? 'bg-accent-blue text-white shadow-sm shadow-accent-blue/20 hover:bg-accent-blue-hover'
                        : 'border border-border bg-surface-elevated text-text-primary hover:bg-surface hover:border-text-tertiary'
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- CTA -------------------------------------------------- */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Ready to Transform
              </span>{' '}
              <span className="text-text-primary">Your Supply Chain?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-text-secondary">
              Join 500+ teams who replaced spreadsheets and legacy tools with
              intelligent supply chain planning.
            </p>

            <CTAForm />

            <p className="mt-4 text-xs text-text-tertiary">
              No credit card required. 14-day free trial.
            </p>
          </div>
        </section>
      </main>

      {/* ---- Footer ------------------------------------------------- */}
      <footer className="border-t border-border-subtle bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
            {/* Brand column */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-blue/10">
                  <Activity className="h-4.5 w-4.5 text-accent-blue" />
                </div>
                <span className="text-lg font-semibold tracking-tight text-text-primary">
                  SupplyPulse
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-tertiary">
                AI-powered supply chain planning for modern distributors and
                manufacturers. Set up in days, not months.
              </p>
              <div className="mt-6 flex gap-3">
                <FooterSocialLink label="Security" icon={Shield} />
                <FooterSocialLink label="Global" icon={Globe} />
              </div>
            </div>

            {/* Nav columns */}
            {Object.entries(footerNav).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="mb-4 text-sm font-semibold text-text-primary">
                  {heading}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-text-tertiary transition-colors duration-150 hover:text-text-secondary"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row">
            <p className="text-xs text-text-tertiary">
              &copy; 2026 SupplyPulse by UPSCALED Inc. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-xs text-text-tertiary transition-colors hover:text-text-secondary"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-xs text-text-tertiary transition-colors hover:text-text-secondary"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-xs text-text-tertiary transition-colors hover:text-text-secondary"
              >
                Security
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Sub-components (server-safe — no interactivity)                     */
/* ------------------------------------------------------------------ */

function KPICard({
  label,
  value,
  trend,
  positive,
}: {
  label: string
  value: string
  trend: string
  positive: boolean
}) {
  return (
    <div className="rounded-xl border border-border-subtle bg-background/60 p-4">
      <p className="mb-1 text-[11px] font-medium text-text-tertiary">{label}</p>
      <p className="font-mono text-xl font-bold text-text-primary">{value}</p>
      <p
        className={`mt-1 font-mono text-xs ${
          positive ? 'text-accent-emerald' : 'text-red-400'
        }`}
      >
        {trend}
      </p>
    </div>
  )
}

function FooterSocialLink({
  label,
  icon: Icon,
}: {
  label: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <div className="flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3">
      <Icon className="h-3.5 w-3.5 text-text-tertiary" />
      <span className="text-xs text-text-tertiary">{label}</span>
    </div>
  )
}

