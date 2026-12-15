import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustedBy } from "@/components/trusted-by"
import { Challenge } from "@/components/challenge"
import { Solution } from "@/components/solution"
import { Services } from "@/components/services"
import { StatsBanner } from "@/components/stats-banner"
import { CaseStudies } from "@/components/case-studies"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Process } from "@/components/process"
import { Testimonials } from "@/components/testimonials"
import { GrowthReview } from "@/components/growth-review"
import { Faq } from "@/components/faq"
import { Cta } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Challenge />
        <Solution />
        <Services />
        <StatsBanner />
        <CaseStudies />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <GrowthReview />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
