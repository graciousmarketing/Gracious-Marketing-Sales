import { testimonials } from '@/data/content'

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
}

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--lime)]">Testimonials</p>
            <h2 className="font-display text-4xl font-bold tracking-tight">What clients say after launch</h2>
          </div>
          <a
            href="https://google.com/search?q=gracious+marketing+reviews"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[var(--muted)] underline-offset-4 hover:text-[var(--paper)] hover:underline"
          >
            Read reviews on Google →
          </a>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-3xl border border-[var(--line)] bg-[#0c1210] p-7">
              <p className="text-sm leading-relaxed text-[var(--paper)]/90">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3 border-t border-[var(--line)] pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--lime)]/15 text-sm font-semibold text-[var(--lime)]">
                  {initials(t.name)}
                </span>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-[var(--muted)]">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
