import { BarChart3, CircleDollarSign, Compass, GitBranch, MessageSquareWarning, Workflow } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const problems = [
  ["Low Conversion Rates", "Your website gets visitors, but too few of them become customers or qualified leads.", BarChart3],
  ["High Cost Per Lead", "You're spending money to generate traffic without getting enough valuable enquiries in return.", CircleDollarSign],
  ["Poor User Experience", "Confusing navigation, weak messaging or unnecessary friction can cause potential customers to drop off.", Compass],
  ["Underperforming Funnels", "Your funnel may generate clicks, but not enough prospects are moving toward a purchase or enquiry.", GitBranch],
  ["Manual Follow-Up", "Leads can be lost when follow-ups, customer communication and internal workflows rely on manual processes.", MessageSquareWarning],
  ["Disconnected Marketing Systems", "Your website, CRM, advertising and automation may not be working together as one customer journey.", Workflow],
] as const

export function Challenge() {
  return (
    <section id="challenge" className="scroll-mt-16 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="The Challenge" title="Getting Traffic but Not Enough Results?" description="More traffic doesn't automatically mean more customers. If your website, store or funnel isn't designed to convert, valuable visitors can leave without taking action. We help identify where your digital customer journey is losing opportunities—and build the systems needed to turn more of those opportunities into measurable results." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map(([title, description, Icon]) => (
            <article key={title} className="depth-card rounded-2xl border border-border bg-card p-6 motion-reveal">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-5 font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
