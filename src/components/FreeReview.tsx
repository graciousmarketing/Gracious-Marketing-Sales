import { useState } from 'react'

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const initial = { name: '', email: '', company: '', website: '', message: '', 'bot-field': '' }

export function FreeReview() {
  const [fields, setFields] = useState(initial)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/free-review-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'free-review', ...fields }),
      })
      if (!res.ok) throw new Error('submit failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="free-review" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.85fr_1fr]">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">Free Growth Review</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">
            Get a complimentary audit of your funnel
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            We'll review your site, funnel, or store and hand back the specific conversion
            opportunities we'd fix first — no obligation.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-[var(--muted)]">
            {[
              'Website / funnel review',
              'Conversion opportunities',
              'Lead-gen experience audit',
              'Customer journey mapping',
              'Automation opportunities',
              'A prioritized next-steps plan',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--lime)]" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-[var(--muted)]">
            Prefer to talk it through? Call us at{' '}
            <a href="tel:+19175550142" className="text-[var(--paper)] underline-offset-4 hover:underline">
              (917) 555-0142
            </a>
            .
          </p>
        </div>

        <div className="rounded-3xl border border-[var(--line)] bg-[#0c1210] p-8">
          {status === 'sent' ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--lime)]/15 font-display text-xl font-bold text-[var(--lime)]">
                ✓
              </span>
              <h3 className="font-display text-xl font-bold">Request received</h3>
              <p className="mt-2 max-w-sm text-sm text-[var(--muted)]">
                We'll be in touch within one business day with your free growth review.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="hidden" name="form-name" value="free-review" />
              <p className="hidden">
                <label>
                  Don't fill this out: <input name="bot-field" onChange={handleChange} value={fields['bot-field']} />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-wide text-[var(--muted)]">Name</span>
                  <input
                    name="name"
                    required
                    value={fields.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-sm outline-none focus:border-[var(--lime)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-wide text-[var(--muted)]">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={fields.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-sm outline-none focus:border-[var(--lime)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-wide text-[var(--muted)]">Company</span>
                  <input
                    name="company"
                    value={fields.company}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-sm outline-none focus:border-[var(--lime)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-wide text-[var(--muted)]">Website URL</span>
                  <input
                    name="website"
                    value={fields.website}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-sm outline-none focus:border-[var(--lime)]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-wide text-[var(--muted)]">
                  What do you need help with?
                </span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={fields.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-sm outline-none focus:border-[var(--lime)]"
                />
              </label>

              {status === 'error' && (
                <p className="text-sm text-red-400">Something went wrong — please try again.</p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-full bg-[var(--lime)] px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Request My Free Review'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
