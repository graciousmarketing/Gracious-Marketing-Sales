import { stats } from "@/lib/data"

export function StatsBanner() {
  return (
    <section className="bg-org-back">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.id} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary-foreground">
                <stat.icon className="h-5 w-5" />
              </span>
              <div>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-xl font-bold text-navy-foreground">
                  {stat.value}
                </dd>
                <p className="text-xs text-primary-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
