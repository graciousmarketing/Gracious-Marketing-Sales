"use client";

import { useState } from "react";
import { ArrowRight, Headphones, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/data";

const FAQ_LIMIT = 5;

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, FAQ_LIMIT);

  const hasMoreFaqs = faqs.length > FAQ_LIMIT;

  const handleLoadMore = () => {
    setShowAll(true);
  };

  const handleShowLess = () => {
    setShowAll(false);

    // If an FAQ outside the first 5 is open,
    // close it and keep the first FAQ open.
    const isOpenFaqVisible = faqs
      .slice(0, FAQ_LIMIT)
      .some((faq) => faq.id === openId);

    if (!isOpenFaqVisible) {
      setOpenId(faqs[0]?.id ?? null);
    }
  };

  return (
    <section id="faq" className="scroll-mt-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-org-text">
            FAQ
          </p>

          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Accordion */}
          <div>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {visibleFaqs.map((faq) => {
                const isOpen = openId === faq.id;

                return (
                  <div key={faq.id}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-300 hover:bg-accent/50"
                      >
                        <span className="text-sm font-semibold text-foreground">
                          {faq.question}
                        </span>

                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                      aria-hidden={!isOpen}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Load More / Show Less */}
            {hasMoreFaqs && (
              <div className="mt-6 flex">
                <Button
                  type="button"
                  variant="outline"
                  onClick={showAll ? handleShowLess : handleLoadMore}
                  className="gap-2"
                >
                  {showAll ? (
                    <>
                      Show Less
                      <Minus className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Load More
                      <Plus className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* Contact Card */}
          <div className="flex flex-col justify-center rounded-2xl border border-primary/15 bg-accent p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Headphones className="h-6 w-6" />
            </span>

            <h3 className="mt-5 text-xl font-bold text-foreground">
              Have More Questions?
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Book a free strategy call and let&apos;s discuss how we can grow
              your business.
            </p>

            <Button asChild className="gap-1.5 whitespace-nowrap px-3 xl:px-4">
              <a href="#growth-review" className="header_btn">
                Book Free Strategy Call
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
