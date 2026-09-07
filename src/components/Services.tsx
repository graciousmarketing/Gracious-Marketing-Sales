import { services } from '@/data/content'

export function Services() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">Services</p>
          <h2 className="font-display text-4xl font-bold tracking-tight">What we build and run for you</h2>
        </div>

        <div className="flex flex-col divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {services.map((s) => (
            <div key={s.n} className="grid gap-6 py-10 lg:grid-cols-[80px_1fr_auto] lg:items-start">
              <span className="font-display text-2xl font-bold text-[var(--lime)]">{s.n}</span>
              <div>
                <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">{s.copy}</p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#free-review"
                className="whitespace-nowrap self-center rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--lime)] hover:text-[var(--lime)]"
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
