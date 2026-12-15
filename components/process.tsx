import { SectionHeading } from "@/components/section-heading"
import { processSteps } from "@/lib/data"

export function Process() {
  return (
    <section id="process" className="scroll-mt-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="A Clear Process From Strategy to Results"
        />

        <div className="relative mt-14">
          {/* connecting line for large screens */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden border-t-2 border-dashed border-border lg:block"
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {processSteps.map((step) => (
              <li
                key={step.id}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-sm">
                  <step.icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {step.step}
                  </span>
                </span>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  {step.step}. {step.title}
                </h3>
                <p className="mt-1.5 max-w-[14rem] text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
