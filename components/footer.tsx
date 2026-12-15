import type { SVGProps } from "react"
import { Mail, MapPin, Phone, PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { footerColumns } from "@/lib/data"

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  )
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function TwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.66l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z" />
    </svg>
  )
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 5.68a4.16 4.16 0 1 0 0 8.32 4.16 4.16 0 0 0 0-8.32Zm0 6.86a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0-5.4Zm5.3-7.02a.97.97 0 1 1-1.94 0 .97.97 0 0 1 1.94 0Z" />
    </svg>
  )
}

const socials = [
  {
    icon: FacebookIcon,
    label: "Facebook",
    href: "https://www.facebook.com/graciousmarketingny/",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    href: "https://www.instagram.com/graciousmarketingny/",
  },
  {
    icon: TwitterIcon,
    label: "Twitter",
    href: "https://twitter.com/GMarketingNY",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/gracious-marketing/",
  },
]

const contact = [
  {
    icon: MapPin,
    label: "New York, USA",
    href: "https://maps.app.goo.gl/3wtzDExzSc7nSNeF9",
  },
  {
    icon: Mail,
    label: "info@graciousmarketing.com",
    href: "mailto:info@graciousmarketing.com",
  },
  {
    icon: Phone,
    label: "(929) 294-6691",
    href: "tel:+19292946691",
  },
]

const footerLinkMap: Record<string, string> = {
  // Services
  "eCommerce Development": "#services",
  "Sales Funnels": "#services",
  "CRM & Automation": "#services",
  "SEO & Marketing": "#services",
  "Web Development": "#services",

  // Quick Links
  "Case Studies": "#case-studies",
  "About Me": "#about",
  Process: "#process",
  Testimonials: "#testimonials",
  FAQ: "#faq",
}

export function Footer() {
  return (
    <footer className="bg-primary text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand + Socials */}
          <div className="lg:col-span-1">
            <Logo invert />

            <ul className="mt-5 flex gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${social.label} page`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-navy-foreground transition-colors hover:bg-primary"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap Columns */}
          {footerColumns.map((column) => (
            <div key={column.id}>
              <h3 className="text-sm font-bold text-navy-foreground">
                {column.title}
              </h3>

              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href={footerLinkMap[link] ?? "#"}
                      className="text-sm transition-colors hover:text-navy-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-navy-foreground">
              Contact
            </h3>

            <ul className="mt-4 space-y-3">
              {contact.map((item) => {
                const isExternal = item.href.startsWith("http")

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-2.5 text-sm transition-colors hover:text-navy-foreground"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Grow Together */}
          <div>
            <h3 className="text-sm font-bold text-navy-foreground">
              Let&apos;s Grow Together
            </h3>

            <p className="mt-4 text-sm leading-relaxed">
              Book a free strategy call and let&apos;s create something amazing
              for your business.
            </p>
            <div className="footer-btn">
                <Button
                      asChild className="gap-1.5 whitespace-nowrap px-3 xl:px-4 org-border">
                      <a href="tel:+19292946691" className="header_btn">
                        <PhoneCall className="h-4 w-4" />
                        Let's Talk
                      </a>
                </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; 2026 Gracious Marketing. All Rights Reserved.</p>

          <div className="flex gap-5">
            <a
              href="https://www.graciousmarketing.com/privacy-policy/" target="_blank" className="transition-colors hover:text-navy-foreground"
            >
              Privacy Policy
            </a>

            <a
              href="https://www.graciousmarketing.com/terms-and-conditions/" target="_blank" className="transition-colors hover:text-navy-foreground"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}