import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";

const applicantTypes = [
  {
    icon: "\u{1F468}\u200D\u{1F393}",
    title: "Individual Students",
    description:
      "Any individual seeking professional certification or career development. No prior experience required for foundation courses.",
    href: "/admissions/apply",
  },
  {
    icon: "\u{1F3E2}",
    title: "Corporate Cohorts",
    description:
      "Enterprises training 5 or more staff. Custom scheduling, group pricing, on-site delivery, and HRDF subsidy assistance.",
    href: "/admissions/corporate",
  },
  {
    icon: "\u2708\uFE0F",
    title: "International Students",
    description:
      "Students from outside the delivery country. Online delivery available globally. Special support for KSA visa and NISA documentation.",
    href: "/admissions/international",
  },
  {
    icon: "\u{1F3C5}",
    title: "Scholarship Applicants",
    description:
      "Merit-based, need-based, and government-sponsored scholarship slots available. HRDF-funded routes for Saudi nationals.",
    href: "/admissions/scholarship",
  },
];

const deliveryModes = [
  {
    icon: "\u{1F4BB}",
    title: "Online / Virtual",
    description:
      "Live instructor-led sessions via video conference. Full access to LMS, recordings, and learning materials. Available globally, anytime zone.",
  },
  {
    icon: "\u{1F3EB}",
    title: "In-Person",
    description:
      "Classroom-based delivery at VVG Academy affiliated facilities. Currently available in KSA (through partner institutes) and expanding across GCC.",
  },
  {
    icon: "\u{1F504}",
    title: "Hybrid",
    description:
      "Combination of live online sessions and physical lab/practical sessions. Best of both \u2014 theoretical depth and hands-on practice.",
  },
];

const heroStats = [
  { value: "50+", label: "Programmes Available" },
  { value: "24h", label: "Admission Response" },
  { value: "Online", label: "Hybrid & In-Person" },
  { value: "UK", label: "Accredited Credentials" },
];

export default function AdmissionsHomePage() {
  return (
    <>
      <HeroSection
        badge="Open Admissions \u00B7 Rolling Intake \u00B7 All Nationalities"
        title={"Begin Your\n"}
        accentText="VVG Academy"
        titleSuffix={"\nJourney Today"}
        subtitle="Apply for any VVG Academy programme online. We welcome individuals, corporate cohorts, and international students. Responses within 24\u201348 hours. Scholarships available."
        stats={heroStats}
      >
        <Link href="/admissions/apply">
          <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
            Apply Now
          </Button>
        </Link>
        <Link href="/admissions/finder">
          <Button
            variant="outline"
            className="border-white/40 px-7 py-3 text-white hover:border-accent hover:text-accent"
          >
            Find Your Course
          </Button>
        </Link>
      </HeroSection>

      <SectionWrapper tag="Applicant Types" title="Who Can Apply?">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {applicantTypes.map((item) => (
            <Link key={item.title} href={item.href}>
              <FeatureCard
                icon={item.icon}
                title={item.title}
                description={item.description}
                className="h-full cursor-pointer hover:border-accent"
              />
            </Link>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        variant="light"
        tag="Delivery Modes"
        title="How We Deliver"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {deliveryModes.map((mode) => (
            <FeatureCard
              key={mode.title}
              icon={mode.icon}
              title={mode.title}
              description={mode.description}
            />
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
