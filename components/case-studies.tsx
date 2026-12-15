import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"
import { caseStudies } from "@/lib/data"

export function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-16 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Case Studies"
          title="Real Projects. Measurable Results."
          description="See how our strategy, development and optimization work has helped businesses improve conversions, increase customer value and generate more revenue."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article
              key={study.id}
              className="depth-card flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={study.image}
                  alt={`${study.title} project preview`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />

                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-foreground">
                  {study.platform}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-foreground">
                  {study.title}
                </h3>

                <div className="mt-5 space-y-4 text-sm leading-6">
                  <div>
                    <p className="font-bold text-foreground">
                      The Challenge
                    </p>
                    <p className="text-muted-foreground">
                      {study.challenge}
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-foreground">
                      What We Did
                    </p>
                    <p className="text-muted-foreground">
                      {study.whatWeDid}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-4">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-sm font-bold text-primary">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[11px] leading-tight text-muted-foreground">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}