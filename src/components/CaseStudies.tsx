import { caseStudies } from '@/data/content'

export function CaseStudies() {
  return (
    <section id="case-studies" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">Case Studies</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">Real funnels, real numbers</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <div key={c.title} className="flex flex-col rounded-3xl border border-[var(--line)] bg-[#0c1210] p-7">
              <span className="mb-4 inline-flex w-fit rounded-full bg-[var(--lime)]/10 px-3 py-1 text-xs font-semibold text-[var(--lime)]">
                {c.tag}
              </span>
              <h3 className="font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{c.sub}</p>

              <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
                <span className="font-semibold text-[var(--paper)]">Challenge — </span>
                {c.challenge}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                <span className="font-semibold text-[var(--paper)]">Solution — </span>
                {c.solution}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-5">
                {c.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-lg font-bold text-[var(--lime)]">{m.value}</div>
                    <div className="text-[11px] text-[var(--muted)]">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
