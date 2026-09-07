export function ClosingCTA() {
  return (
    <section className="border-y border-[var(--line)] bg-[#0c1210] px-6 py-24 text-center">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Ready to see where your revenue is leaking?
        </h2>
        <p className="mt-4 text-[var(--muted)]">
          Book a free consultation and walk away with a clear picture of what to fix first.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#free-review"
            className="rounded-full bg-[var(--lime)] px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-transform hover:-translate-y-0.5"
          >
            Book A Consultation
          </a>
          <a href="tel:+19175550142" className="text-sm text-[var(--muted)] hover:text-[var(--paper)]">
            or call (917) 555-0142
          </a>
        </div>
      </div>
    </section>
  )
}
