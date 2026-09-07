import { useState } from 'react'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#why-us', label: 'About' },
  { href: '#process', label: 'Process' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#free-review', label: 'Free Review' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--ink)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          Gracious<span className="text-[var(--lime)]">.</span>Marketing
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href="tel:+19175550142" className="text-sm text-[var(--muted)] hover:text-[var(--paper)]">
            Let's Talk
          </a>
          <a
            href="#free-review"
            className="rounded-full bg-[var(--lime)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-transform hover:-translate-y-0.5"
          >
            Book A Consultation
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.5 lg:hidden"
          aria-label="Toggle menu"
        >
          <span className="h-0.5 w-6 bg-[var(--paper)]" />
          <span className="h-0.5 w-6 bg-[var(--paper)]" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-[var(--line)] px-6 py-6 lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-[var(--muted)]">
              {l.label}
            </a>
          ))}
          <a
            href="#free-review"
            onClick={() => setOpen(false)}
            className="rounded-full bg-[var(--lime)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--ink)]"
          >
            Book A Consultation
          </a>
        </nav>
      )}
    </header>
  )
}
