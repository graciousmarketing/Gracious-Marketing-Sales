import { ArrowRight, CheckCircle2 } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const stages = [
  ["01", "ATTRACT", "Create digital experiences that communicate your value clearly and support your marketing efforts."],
  ["02", "ENGAGE", "Give visitors a clear, intuitive experience that helps them understand your offer and take the next step."],
  ["03", "CONVERT", "Optimize pages, funnels, forms, offers and checkout experiences to turn more visitors into customers or leads."],
  ["04", "AUTOMATE", "Connect CRM, email, SMS and workflows to improve follow-up and reduce manual work."],
] as const

export function Solution() {
  return (
    <section id="solution" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The Solution" title="Build a Digital Experience That Works Harder for Your Business" />
        <div className="mx-auto mt-6 max-w-3xl space-y-3 text-center leading-7 text-muted-foreground">
          <p>Gracious Marketing combines strategy, development, conversion optimization and automation to create digital experiences built around your business goals.</p>
          <p>Instead of simply building another website or funnel, we focus on the complete customer journey—from the first click to the final conversion and everything that happens after.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stages.map(([number, title, description], index) => (
            <article key={title} className="depth-card relative flex min-h-64 flex-col rounded-2xl border border-border bg-card p-6 motion-reveal">
              <div className="flex items-center justify-between"><span className="text-sm font-bold text-primary">{number}</span><ArrowRight className={index === stages.length - 1 ? "invisible h-4 w-4" : "h-4 w-4 text-primary/50"} /></div>
              <h3 className="mt-8 text-xl font-bold tracking-wide text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              {/*<div className="mt-auto pt-6"><span className="block h-1 w-12 rounded-full bg-primary/20"><span className="block h-1 w-6 rounded-full bg-primary" /></span></div>*/}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
