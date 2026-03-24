import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { ScholarshipForm } from "@/components/forms/scholarship-form";

const scholarshipTypes = [
  {
    icon: "\u{1F3C6}",
    title: "Merit Scholarship",
    description:
      "Full or partial fee waiver for outstanding academic/professional achievers. Apply with supporting evidence of achievements and references.",
    borderColor: "border-t-[3px] border-t-accent",
  },
  {
    icon: "\u2764\uFE0F",
    title: "Need-Based Bursary",
    description:
      "Financial support for deserving candidates who cannot afford full fees. Application includes income declaration and personal statement.",
    borderColor: "border-t-[3px] border-t-secondary",
  },
  {
    icon: "\u{1F3DB}\uFE0F",
    title: "HRDF Funding (KSA)",
    description:
      "Saudi nationals may be eligible for HRDF (Human Resources Development Fund) subsidised training. VVG Academy assists with application paperwork.",
    borderColor: "border-t-[3px] border-t-primary",
  },
  {
    icon: "\u{1F30D}",
    title: "WBG Sponsorship",
    description:
      "The WBG ecosystem offers limited sponsored scholarships for aspiring entrepreneurs from developing markets each year.",
    borderColor: "border-t-[3px] border-t-[#7C3AED]",
  },
];

export default function ScholarshipPage() {
  return (
    <>
      <HeroSection
        badge="Merit \u00B7 Need \u00B7 HRDF \u00B7 Government Sponsored"
        title="Scholarships & Funding"
        subtitle="VVG Academy offers multiple scholarship and funding pathways to ensure world-class education is accessible to deserving candidates regardless of financial status."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {scholarshipTypes.map((scholarship) => (
            <FeatureCard
              key={scholarship.title}
              icon={scholarship.icon}
              title={scholarship.title}
              description={scholarship.description}
              className={scholarship.borderColor}
            />
          ))}
        </div>

        <ScholarshipForm />
      </SectionWrapper>
    </>
  );
}
