"use client"

import { useState } from "react"
import { ArrowRight, Menu, PhoneCall, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { navLinks } from "@/lib/data"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 shadow-sm backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-7xl min-w-0 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <a className="shrink-0" href="#home" aria-label="Gracious Marketing home">
          <Logo />
        </a>

        <ul className="hidden min-w-0 flex-1 items-center justify-end gap-4 xl:gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Button asChild variant="outline" className="bg-primary text-primary-foreground gap-1.5 whitespace-nowrap px-3 xl:px-4">
            <a href="tel:(929) 294-6691" className="header_btn">
              <PhoneCall className="h-4 w-4 " />
              Let's Talk
            </a>
          </Button>
          <Button asChild className="bg-org-back gap-1.5 whitespace-nowrap px-3 xl:px-4">
              <a href="#growth-review" className="header_btn">
                Book A Consultation
                <ArrowRight className="h-4 w-4" />
              </a>
        </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 grid gap-2 sm:grid-cols-2">
              <Button asChild variant="outline" className="w-full gap-1.5" onClick={() => setOpen(false)}>
                <a href="tel:(929) 294-6691" className="header_btn">
                  <PhoneCall className="h-4 w-4" />
                  Let's Talk
                </a>
              </Button>
              <Button asChild className="bg-org-back w-full gap-1.5">
                  <a href="#growth-review" className="header_btn" onClick={() => setOpen(false)}>
                    Book A Consultation
                    <ArrowRight className="h-4 w-4" />
                  </a>
               </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
