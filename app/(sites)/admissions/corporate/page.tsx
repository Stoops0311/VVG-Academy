import Link from "next/link";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { InfoBox } from "@/components/cards/info-box";
import { CorporateCohortForm } from "@/components/forms/corporate-cohort-form";

const corporateFeatures = [
  {
    icon: "\u{1F4B0}",
    title: "Group Pricing",
    description:
      "10% discount for 5\u201310 trainees. 20% for 11\u201325. 30%+ for 25+ trainees. Custom corporate packages for 50+ employees.",
  },
  {
    icon: "\u{1F4C5}",
    title: "Custom Scheduling",
    description:
      "We adapt training schedules to your business calendar \u2014 weekends, evenings, or intensive bootcamp formats to minimise productivity disruption.",
  },
  {
    icon: "\u{1F3DB}\uFE0F",
    title: "HRDF & Government Subsidies",
    description:
      "VVG Academy programmes are eligible for HRDF subsidies for Saudi companies. We assist with application documentation and approval tracking.",
  },
];

export default function CorporatePage() {
  return (
    <>
      <HeroSection
        badge="5+ Employees \u00B7 Custom Scheduling \u00B7 HRDF Eligible"
        title="Corporate Cohort Enrolment"
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <InfoBox className="mb-8 text-[0.88rem] leading-relaxed text-muted-foreground">
          For full corporate training agreements, please visit the{" "}
          <Link
            href="/partnership"
            className="font-semibold text-secondary hover:underline"
          >
            Partnership Portal &rarr; Corporate Training section
          </Link>{" "}
          which includes the complete agreement form. This page is for quick
          cohort enrolment enquiries.
        </InfoBox>

        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {corporateFeatures.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <CorporateCohortForm />
      </SectionWrapper>
    </>
  );
}
