import { faqs } from '@/data/content'
import { useState } from 'react'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">FAQ</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">Common questions</h2>
        </div>
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-semibold">{f.q}</span>
                  <span
                    className={`shrink-0 font-display text-xl text-[var(--lime)] transition-transform ${isOpen ? 'rotate-45' : ''}`}
                  >
                    +
                  </span>
                </button>
                {isOpen && <p className="pb-5 text-sm leading-relaxed text-[var(--muted)]">{f.a}</p>}
              </div>
            )
          })}
        </div>
        <div className="mt-10 text-center">
          <a
            href="#free-review"
            className="inline-block rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold transition-colors hover:border-[var(--lime)] hover:text-[var(--lime)]"
          >
            Book Free Strategy Call
          </a>
        </div>
      </div>
    </section>
  )
}
