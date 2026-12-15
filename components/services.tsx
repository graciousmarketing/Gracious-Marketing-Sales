import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { services } from "@/lib/data"

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="What We Can Build For You" title="Solutions Designed Around Your Growth Goals" description="Whether you need a better online store, a higher-converting funnel, stronger lead generation or connected marketing systems, we provide the strategy and technical expertise to bring it together." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="depth-card group flex flex-col rounded-2xl border border-border bg-card p-6 motion-reveal">
              <div className="flex items-center justify-between"><span className="text-sm font-bold text-primary">{service.number}</span><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary"><service.icon className="h-5 w-5" /></span></div>
              <h3 className="mt-6 text-lg font-bold text-foreground">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.description}</p>
              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-foreground">What you receive</p>
              <ul className="mt-3 flex-1 space-y-2">{service.points.map((point) => <li key={point} className="flex gap-2 text-sm text-muted-foreground"><span className="text-primary">✓</span>{point}</li>)}</ul>
              <a href="#growth-review" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">{service.cta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
