import { SectionHeading } from "@/components/section-heading"

const platforms = [
  ["Shopify", "/shopify_glyph.svg"],
  ["Checkout Champ", "/CheckoutChamp.png"],
  ["Funnelish", "/Funnelish.png"],
  ["HighLevel", "/tmprddpnggj.webp"],
  ["ClickFunnels", "/ClickFunnels.png"],
  ["BigCommerce", "/BigCommerce.png"],
  ["WordPress", "/WordPress.png"],
] as const

export function TrustedBy() {
  return (
    <section id="about" className="scroll-mt-16 border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Experience & Expertise" title="Trusted Experience Across Leading Digital Platforms" description="From eCommerce platforms and sales-funnel tools to CRM and automation systems, we have the experience to build and optimize the technology behind your digital growth." />
        <div className="mt-12 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="mx-auto flex flex-wrap min-w-full items-center justify-center gap-5 px-2 sm:gap-8">
            {platforms.map(([name, src]) => (
              <li key={name} className="depth-card flex shrink-0 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-foreground/75">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-background p-1.5 shadow-sm">
                  <img src={src} alt={`${name} logo`} className="h-6 w-6 object-contain" loading="lazy" />
                </span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
