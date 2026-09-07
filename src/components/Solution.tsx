import { solution } from '@/data/content'

export function Solution() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">The Solution</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">
            One system, built around how customers actually buy
          </h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-4">
          {solution.map((s, i) => (
            <div key={s.label} className="relative border-t border-[var(--line)] pt-6">
              {i < solution.length - 1 && (
                <span className="absolute right-0 top-5 hidden h-px w-8 translate-x-full bg-[var(--line)] lg:block" />
              )}
              <span className="font-display text-sm text-[var(--lime)]">{s.step}</span>
              <h3 className="mt-3 font-display text-xl font-bold">{s.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
