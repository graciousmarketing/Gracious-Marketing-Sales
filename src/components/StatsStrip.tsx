import { stats } from '@/data/content'

export function StatsStrip() {
  return (
    <section className="border-y border-[var(--line)] bg-[#0c1210] px-6 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl font-bold text-[var(--lime)] sm:text-4xl">{s.value}</div>
            <div className="mt-2 text-xs uppercase tracking-wide text-[var(--muted)]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
