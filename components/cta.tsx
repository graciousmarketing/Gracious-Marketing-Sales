import { ArrowRight, FileSearch, PhoneCall } from "lucide-react"

export function Cta() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-accent px-6 py-12 sm:px-12">
          <p className="text-sm font-bold uppercase tracking-widest text-org-text">
            Ready to Grow?
          </p>

          <div className="mt-4 flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Turn More Traffic Into Measurable Business Results
              </h2>

              <p className="mt-4 text-pretty leading-relaxed">
                Let's identify what's holding your website, store or funnel
                back and create a clear plan to improve conversions, leads and
                revenue.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#growth-review"
                className="inline-flex border items-center justify-center gap-2 rounded-lg bg-background px-5 py-3 text-sm font-semibold bg-primary text-primary-foreground"
              >
                <FileSearch className="h-4 w-4" />
                Book A Consultation
              </a>

              <a
                href="tel:(929) 294-6691"
                className="inline-flex items-center justify-center gap-2 rounded-lg border bg-org-back border-primary-foreground/30 px-5 py-3 text-sm font-semibold text-navy-foreground hover:bg-primary-foreground/10"
              >
                <PhoneCall className="h-4 w-4" />
                Let's Talk
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}