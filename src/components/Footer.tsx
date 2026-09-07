const columns = [
  {
    title: 'Services',
    links: ['eCommerce Development', 'Sales Funnels', 'CRM & Automation', 'SEO & Content', 'Web Development'],
  },
  {
    title: 'Quick Links',
    links: ['Case Studies', 'About', 'Process', 'Testimonials', 'Free Review'],
  },
  {
    title: 'Contact',
    links: ['hello@graciousmarketing.com', '(917) 555-0142', 'New York, NY'],
  },
]

export function Footer() {
  return (
    <footer className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-[var(--line)] pb-12 lg:grid-cols-[1.2fr_0.6fr_0.6fr_0.6fr]">
          <div>
            <span className="font-display text-lg font-bold">
              Gracious<span className="text-[var(--lime)]">.</span>Marketing
            </span>
            <p className="mt-4 max-w-xs text-sm text-[var(--muted)]">
              Digital growth partner for ecommerce brands, funnels, and service businesses that want revenue,
              not just traffic.
            </p>
            <div className="mt-6 flex gap-3">
              {['Facebook', 'Instagram', 'X', 'LinkedIn'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-xs text-[var(--muted)] transition-colors hover:border-[var(--lime)] hover:text-[var(--lime)]"
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l} className="text-sm text-[var(--muted)]">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-[var(--muted)]">
          <span>© 2026 Gracious Marketing. All Rights Reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[var(--paper)]">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[var(--paper)]">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
