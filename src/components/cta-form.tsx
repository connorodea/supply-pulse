'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function CTAForm() {
  const [email, setEmail] = useState('')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        // In production, this would submit to an API
        if (email) {
          window.location.href = `/dashboard?email=${encodeURIComponent(email)}`
        }
      }}
      className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your work email"
        className="h-12 flex-1 rounded-xl border border-border bg-surface px-4 text-sm text-text-primary placeholder:text-text-tertiary transition-colors duration-150 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
      />
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent-blue px-6 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all duration-200 hover:bg-accent-blue-hover hover:shadow-accent-blue/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Start Free Trial
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  )
}
