import { createFileRoute } from '@tanstack/react-router'
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { PlatformStrip } from '@/components/PlatformStrip'
import { Challenge } from '@/components/Challenge'
import { Solution } from '@/components/Solution'
import { Services } from '@/components/Services'
import { StatsStrip } from '@/components/StatsStrip'
import { CaseStudies } from '@/components/CaseStudies'
import { WhyUs } from '@/components/WhyUs'
import { Process } from '@/components/Process'
import { Testimonials } from '@/components/Testimonials'
import { FreeReview } from '@/components/FreeReview'
import { FAQ } from '@/components/FAQ'
import { ClosingCTA } from '@/components/ClosingCTA'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen">
      <div className="grain" />
      <Nav />
      <Hero />
      <PlatformStrip />
      <Challenge />
      <Solution />
      <Services />
      <StatsStrip />
      <CaseStudies />
      <WhyUs />
      <Process />
      <Testimonials />
      <FreeReview />
      <FAQ />
      <ClosingCTA />
      <Footer />
    </div>
  )
}
