import { whyUs } from '@/data/content'

export function WhyUs() {
  return (
    <section id="why-us" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">Why Gracious Marketing</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">Built for the numbers, not the pitch deck</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <div key={w.title} className="rounded-3xl border border-[var(--line)] p-7">
              <h3 className="font-display text-lg font-bold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{w.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
