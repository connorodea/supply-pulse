'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Activity, Eye, EyeOff, Loader2, Check, X } from 'lucide-react'

interface PasswordCheck {
  label: string
  met: boolean
}

function getPasswordStrength(password: string): {
  score: number
  checks: PasswordCheck[]
} {
  const checks: PasswordCheck[] = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { label: 'Contains a number', met: /[0-9]/.test(password) },
    {
      label: 'Contains special character',
      met: /[^A-Za-z0-9]/.test(password),
    },
  ]

  const score = checks.filter((c) => c.met).length
  return { score, checks }
}

function getStrengthLabel(score: number): { text: string; color: string } {
  if (score <= 1) return { text: 'Weak', color: '#EF4444' }
  if (score <= 2) return { text: 'Fair', color: '#F59E0B' }
  if (score <= 3) return { text: 'Good', color: '#F59E0B' }
  if (score === 4) return { text: 'Strong', color: '#10B981' }
  return { text: 'Very Strong', color: '#10B981' }
}

export default function SignupPage() {
  const [fullName, setFullName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const { score, checks } = useMemo(
    () => getPasswordStrength(password),
    [password]
  )
  const strengthInfo = useMemo(() => getStrengthLabel(score), [score])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    // Client-side validation
    if (!fullName.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!companyName.trim()) {
      setError('Please enter your company name.')
      return
    }
    if (!email.trim()) {
      setError('Please enter your work email.')
      return
    }
    if (score < 3) {
      setError('Please choose a stronger password.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreedToTerms) {
      setError('You must agree to the Terms of Service and Privacy Policy.')
      return
    }

    setLoading(true)

    // Simulate registration delay (no real DB yet)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setLoading(false)
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B1120] px-4 py-12">
        <div className="relative w-full max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10B981]/10">
              <Check className="h-8 w-8 text-[#10B981]" />
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Account created!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Your 14-day free trial has started. Check your email for a
            confirmation link, then sign in to get started.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Go to Sign In
          </Link>
          <p className="mt-8 text-xs text-slate-500">
            SupplyPulse by UPSCALED Inc.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1120] px-4 py-12">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(59, 130, 246, 0.08), transparent)',
          }}
        />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <Link href="/" className="mb-6 flex items-center gap-2.5">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B82F6]/10">
              <Activity className="h-5 w-5 text-[#3B82F6]" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-white">
              SupplyPulse
            </span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Create your account
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Start your 14-day free trial
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-white/10 bg-[#1E293B] p-8 shadow-xl shadow-black/20">
          {/* Error message */}
          {error && (
            <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Connor O'Dea"
                className="w-full rounded-lg border border-white/10 bg-[#0F172A] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
              />
            </div>

            {/* Company name */}
            <div>
              <label
                htmlFor="companyName"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Company name
              </label>
              <input
                id="companyName"
                type="text"
                autoComplete="organization"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="UPSCALED Inc."
                className="w-full rounded-lg border border-white/10 bg-[#0F172A] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
              />
            </div>

            {/* Work email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-white/10 bg-[#0F172A] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full rounded-lg border border-white/10 bg-[#0F172A] px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-300"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Strength indicator */}
              {password.length > 0 && (
                <div className="mt-3 space-y-2">
                  {/* Strength bar */}
                  <div className="flex items-center gap-2">
                    <div className="flex flex-1 gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-1.5 flex-1 rounded-full transition-colors"
                          style={{
                            backgroundColor:
                              i < score
                                ? strengthInfo.color
                                : 'rgba(255,255,255,0.06)',
                          }}
                        />
                      ))}
                    </div>
                    <span
                      className="text-xs font-medium"
                      style={{ color: strengthInfo.color }}
                    >
                      {strengthInfo.text}
                    </span>
                  </div>

                  {/* Checklist */}
                  <div className="space-y-1">
                    {checks.map((check) => (
                      <div
                        key={check.label}
                        className="flex items-center gap-2"
                      >
                        {check.met ? (
                          <Check className="h-3 w-3 text-[#10B981]" />
                        ) : (
                          <X className="h-3 w-3 text-slate-600" />
                        )}
                        <span
                          className={`text-xs ${
                            check.met ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {check.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className={`w-full rounded-lg border bg-[#0F172A] px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:ring-1 ${
                    confirmPassword && confirmPassword !== password
                      ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500'
                      : 'border-white/10 focus:border-[#3B82F6] focus:ring-[#3B82F6]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-300"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {confirmPassword && confirmPassword !== password && (
                <p className="mt-1.5 text-xs text-red-400">
                  Passwords do not match
                </p>
              )}
            </div>

            {/* Terms agreement */}
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-white/10 bg-[#0F172A] text-[#3B82F6] focus:ring-[#3B82F6] focus:ring-offset-0"
              />
              <span className="text-sm text-slate-400">
                I agree to the{' '}
                <a
                  href="#"
                  className="font-medium text-[#3B82F6] hover:text-blue-400"
                >
                  Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="#"
                  className="font-medium text-[#3B82F6] hover:text-blue-400"
                >
                  Privacy Policy
                </a>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 focus:ring-offset-[#1E293B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-slate-500">or</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Sign in link */}
          <p className="text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-medium text-[#3B82F6] transition-colors hover:text-blue-400"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-xs text-slate-500">
          SupplyPulse by UPSCALED Inc.
        </p>
      </div>
    </div>
  )
}
