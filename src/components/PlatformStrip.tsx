import { platforms } from '@/data/content'

export function PlatformStrip() {
  return (
    <div className="border-y border-[var(--line)] py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-6 text-sm uppercase tracking-widest text-[var(--muted)]">
        {platforms.map((p) => (
          <span key={p}>{p}</span>
        ))}
      </div>
    </div>
  )
}
