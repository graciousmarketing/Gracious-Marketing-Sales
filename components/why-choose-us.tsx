import { BarChart3, Code2, FlaskConical, Handshake, Target, Trophy } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const reasons = [
  ["Results-Focused", "We focus on measurable outcomes such as conversions, leads, customer value and revenue—not simply launching another digital asset.", Target],
  ["10+ Years of Experience", "Bring more than a decade of experience across eCommerce, websites, funnels, CRM and marketing automation.", Trophy],
  ["150+ Projects Delivered", "Experience across different industries, platforms and business models.", Handshake],
  ["Technical Expertise", "Work across Shopify, BigCommerce, WordPress, HighLevel, Funnelish, Checkout Champ and other digital platforms.", Code2],
  ["Customized Solutions", "Your business, audience and goals are different. We build solutions around your requirements rather than forcing you into a one-size-fits-all approach.", FlaskConical],
  ["Long-Term Optimization", "Launch is only the beginning. We can continue analyzing, testing and improving your digital experience as your business grows.", BarChart3],
] as const

export function WhyChooseUs() {
  return <section id="why-us" className="scroll-mt-16 bg-secondary/40"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><SectionHeading eyebrow="Why Gracious Marketing" title="Strategy, Technology & Conversion—Working Together" description="You don't need more disconnected digital services. You need the right strategy, technology and execution working together toward the same business goal." /><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{reasons.map(([title, text, Icon]) => <article key={title} className="depth-card rounded-2xl border border-border bg-card p-6 motion-reveal"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary"><Icon className="h-5 w-5" /></div><h3 className="mt-5 font-bold text-foreground">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div></div></section>
}
