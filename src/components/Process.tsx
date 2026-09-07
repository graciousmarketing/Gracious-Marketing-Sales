import { process } from '@/data/content'

export function Process() {
  return (
    <section id="process" className="border-y border-[var(--line)] bg-[#0c1210] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">Process</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">How an engagement runs</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((p) => (
            <div key={p.n}>
              <span className="font-display text-3xl font-bold text-[var(--lime)]">{p.n}</span>
              <h3 className="mt-3 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
