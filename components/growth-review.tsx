"use client"

import { useState } from "react"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"

const reviewItems = [
  "Your current website, store or funnel",
  "Conversion opportunities",
  "Lead-generation experience",
  "Customer journey and user experience",
  "Automation opportunities",
  "Potential next steps",
]

export function GrowthReview() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setError("")

    const form = new FormData(event.currentTarget)
    const payload = Object.fromEntries(form.entries())

    try {
      const response = await fetch("/api/growth-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || "Submission failed")
      setSubmitted(true)
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="Free Growth Review" title="Find Out Where Your Website or Funnel Can Improve" className="text-left" />
          <p className="mt-6 max-w-lg leading-7 text-muted-foreground">Not sure what&apos;s holding your digital performance back?</p>
          <p className="mt-3 max-w-lg leading-7 text-muted-foreground">Get a free review of your current website, store, funnel or marketing setup. We&apos;ll discuss your goals, identify potential opportunities and outline practical next steps.</p>
          <h3 className="mt-8 font-bold text-foreground">What We&apos;ll Review:</h3>
          <ul className="mt-4 space-y-3">
            {reviewItems.map((item) => <li key={item} className="flex items-start gap-3 text-sm"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{item}</li>)}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">Prefer to talk now? <a className="font-semibold text-primary" href="tel:(929) 294-6691">(929) 294-6691</a></p>
        </div>
        <div id="growth-review" className="rounded-3xl border border-border bg-accent p-6 sm:p-8">
          {submitted ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center"><CheckCircle2 className="h-14 w-14 text-primary" /><h3 className="mt-6 text-2xl font-bold">Your review request is in.</h3><p className="mt-3 max-w-sm leading-7 text-muted-foreground">Thanks for reaching out. We&apos;ll be in touch with the next steps.</p></div>
          ) : (
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <h2 className="text-2xl font-bold text-foreground">Let&apos;s Talk About Your Growth Goals</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">Name<input required name="name" autoComplete="name" className="h-11 rounded-lg border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-primary" /></label>
                <label className="grid gap-2 text-sm font-semibold">Email<input required type="email" name="email" autoComplete="email" className="h-11 rounded-lg border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-primary" /></label>
                <label className="grid gap-2 text-sm font-semibold">Company<input required name="company" autoComplete="organization" className="h-11 rounded-lg border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-primary" /></label>
                <label className="grid gap-2 text-sm font-semibold">Website URL<input name="website" type="url" placeholder="https://" className="h-11 rounded-lg border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-primary" /></label>
              </div>
              <label className="grid gap-2 text-sm font-semibold">What do you need help with?<textarea required name="help" rows={5} className="resize-none rounded-lg border border-input bg-background px-3 py-3 font-normal outline-none focus:ring-2 focus:ring-primary" /></label>
              {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-fit">{isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" />Sending request...</> : <>Request My Free Review <ArrowRight className="h-4 w-4" /></>}</Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
