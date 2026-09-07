import { challenges } from '@/data/content'

export function Challenge() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">The Challenge</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">
            Most sites and funnels leak revenue in the same six places
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c, i) => (
            <div key={c.title} className="bg-[#0c1210] p-8">
              <span className="font-display text-3xl font-bold text-[var(--muted)]/40">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{c.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
