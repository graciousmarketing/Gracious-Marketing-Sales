const dashboard = [
  { label: 'Total Revenue', value: '$2.13M', delta: '+18.4%' },
  { label: 'Conversion Rate', value: '4.6%', delta: '+41%' },
  { label: 'Avg. Order Value', value: '$179.30', delta: '+22%' },
  { label: 'Total Orders', value: '6,214', delta: '+9.7%' },
  { label: 'New Customers', value: '3,402', delta: '+14%' },
  { label: 'New Revenue', value: '$6,041', delta: '+6.2%' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-20 pb-24">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[var(--lime)] opacity-[0.08] blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rise">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">
            Digital Growth &amp; Conversion Partner
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Turning Traffic into <span className="text-[var(--lime)]">Leads, Customers</span> &amp; Revenue
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">
            We design and build websites, stores, funnels, and automation systems that convert the
            traffic you already have — instead of just chasing more of it.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#free-review"
              className="rounded-full bg-[var(--lime)] px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-transform hover:-translate-y-0.5"
            >
              Book A Consultation
            </a>
            <a href="tel:+19175550142" className="text-sm text-[var(--muted)] underline-offset-4 hover:text-[var(--paper)] hover:underline">
              or call (917) 555-0142
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-[var(--line)] pt-8">
            {[
              ['11+', 'Years Experience'],
              ['160+', 'Projects Delivered'],
              ['New York', 'USA Based'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-bold text-[var(--lime)]">{n}</div>
                <div className="text-xs uppercase tracking-wide text-[var(--muted)]">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rise rounded-3xl border border-[var(--line)] bg-[#101712] p-6 shadow-2xl" style={{ animationDelay: '0.15s' }}>
          <div className="mb-5 flex items-center justify-between">
            <span className="text-xs uppercase tracking-wide text-[var(--muted)]">Live Performance</span>
            <span className="flex h-2 w-2 rounded-full bg-[var(--lime)]" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {dashboard.map((d) => (
              <div key={d.label} className="rounded-2xl border border-[var(--line)] bg-[#0c1210] p-4">
                <div className="text-xs text-[var(--muted)]">{d.label}</div>
                <div className="mt-1.5 font-display text-xl font-bold">{d.value}</div>
                <div className="mt-1 text-xs font-semibold text-[var(--lime-dim)]">{d.delta}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
