import { ArrowUpRight } from "lucide-react"

function TrendLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 90"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 70 L20 60 L40 66 L60 48 L80 54 L100 38 L120 44 L140 26 L160 40 L180 30 L200 46 L220 24 L240 34 L260 18 L280 28 L300 12 L320 20"
        stroke="var(--electric)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const bottomMetrics = [
  { label: "Average Order Value", value: "$186.75", change: "28.4%" },
  { label: "Total Orders", value: "6,782", change: "24.1%" },
  { label: "New Customers", value: "3,671", change: "18.7%" },
]

export function DashboardMockup() {
  return (
    <div className="motion-float relative [perspective:1200px]">
      <div className="brand-glow rounded-2xl border border-border bg-card p-4 shadow-xl shadow-primary/10 transition-transform duration-700 [transform:rotateX(2deg)_rotateY(-3deg)] hover:[transform:rotateX(0deg)_rotateY(0deg)_translateY(-6px)] sm:p-5">
        {/* Main revenue panel */}
        <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Total Revenue
              </p>
              <p className="mt-1 text-2xl font-bold text-foreground">$2.45M</p>
              <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <ArrowUpRight className="h-3.5 w-3.5" />
                34.6%
                <span className="font-normal text-muted-foreground">
                  vs last 30 days
                </span>
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card px-3 py-2 text-right shadow-sm">
              <p className="text-[10px] font-medium text-muted-foreground">
                Conversion Rate
              </p>
              <p className="text-lg font-bold text-org-text">+43%</p>
              <p className="flex items-center justify-end gap-0.5 text-[10px] font-semibold text-emerald-600">
                <ArrowUpRight className="h-3 w-3" />
                12.6%
              </p>
            </div>
          </div>
          <TrendLine className="mt-4 h-24 w-full" />
        </div>

        {/* Bottom metric cards */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {bottomMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border bg-background p-3"
            >
              <p className="truncate text-[10px] font-medium text-muted-foreground">
                {metric.label}
              </p>
              <p className="mt-1 text-sm font-bold text-foreground sm:text-base">
                {metric.value}
              </p>
              <p className="flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600">
                <ArrowUpRight className="h-3 w-3" />
                {metric.change}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -left-3 top-1/3 hidden rounded-lg border border-border bg-card px-3 py-2 shadow-lg sm:block">
        <p className="text-[10px] font-medium text-muted-foreground">
          New Revenue
        </p>
        <p className="text-sm font-bold text-foreground">+$6,630</p>
      </div>
    </div>
  )
}
