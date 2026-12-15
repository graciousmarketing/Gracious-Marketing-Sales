import { ArrowRight, BadgeCheck, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardMockup } from "@/components/dashboard-mockup";

const proofPoints = [
  { icon: ShieldCheck, label: "10+ Years Experience" },
  { icon: BadgeCheck, label: "150+ Projects Delivered" },
  { icon: MapPin, label: "USA Based (New York)" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_35%,rgba(55,99,146,0.12),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f7faff_100%)]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:py-24 lg:px-8">
        <div className="motion-reveal">
          <span className="text-muted-foreground inline-flex items-center rounded-full border border-primary/20 brand-glow px-3.5 py-1.5 text-xs font-semibold">
            DIGITAL GROWTH & CONVERSION PARTNER
          </span>

          <h1 className="mt-6 text-pretty text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Turn More Traffic into Leads,{" "}
            <span className="text-org-text"> Customers</span> &{" "}
            <span className="text-org-text">Revenue</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            We build and optimize websites, eCommerce stores, sales funnels and
            automation systems designed to help businesses convert more
            visitors, generate more leads and grow revenue.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="gap-1.5 whitespace-nowrap px-3 xl:px-4">
              <a href="#growth-review" className="header_btn">
                Book A Consultation
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {proofPoints.map((point) => (
              <li
                key={point.label}
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
              >
                <point.icon className="h-4 w-4 text-primary" />
                {point.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <DashboardMockup />
          <p className="mt-4 text-center text-xs font-medium text-muted-foreground">
            Proven strategies. Measurable results.
          </p>
        </div>
      </div>
    </section>
  );
}
