import Link from "next/link";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { InfoBox } from "@/components/cards/info-box";

const tiers = [
  {
    icon: "\u{1F3DB}\u{FE0F}",
    title: "Level 1 — WBG / VVG UK",
    description:
      "VVG Academy (UK) and World Business Groups as the top-level accreditation and standards authority. All credentials trace back to UK registration.",
    borderColor: "border-t-4 border-t-primary",
  },
  {
    icon: "\u{1F393}",
    title: "Level 2 — University Partners",
    description:
      "UK, European, and American university affiliations providing dual-certification pathways and academic credit recognition for eligible programmes.",
    borderColor: "border-t-4 border-t-accent",
  },
  {
    icon: "\u{1F30D}",
    title: "Level 3 — VVG Branches",
    description:
      "Official VVG Academy branches in Saudi Arabia, GCC, and other markets — operating under licence with full VVG brand and curriculum standards.",
    borderColor: "border-t-4 border-t-secondary",
  },
  {
    icon: "\u{1F3EB}",
    title: "Level 4 — Affiliated Institutes",
    description:
      "Training institutes, colleges, and universities that have been formally affiliated with VVG Academy — delivering VVG-certified programmes under oversight.",
    borderColor: "border-t-4 border-t-muted-foreground",
  },
];

const qaCards = [
  {
    icon: "\u{1F4CB}",
    title: "Curriculum Review",
    description:
      "Annual curriculum review cycle with industry advisory input. Programmes updated every 6–12 months to reflect industry certification changes and market needs.",
  },
  {
    icon: "\u{1F9D1}\u{200D}\u{1F3EB}",
    title: "Instructor Vetting",
    description:
      "All instructors undergo a rigorous 3-stage vetting process: credentials verification, subject-matter assessment, and teaching methodology evaluation.",
  },
  {
    icon: "\u{1F4CA}",
    title: "Student Outcomes Tracking",
    description:
      "Exam pass rates, employment outcomes, and student satisfaction surveys tracked quarterly. Minimum 80% pass rate target maintained per programme.",
  },
  {
    icon: "\u{1F50D}",
    title: "Institutional Audits",
    description:
      "Affiliated institutions undergo annual quality audits — facility inspection, student record review, instructor performance assessment, and regulatory compliance check.",
  },
  {
    icon: "\u{1F3C5}",
    title: "Certification Standards",
    description:
      "All certificates issued by VVG Academy carry a unique certificate number, digital verification link, and QR code for instant credential authenticity checking.",
  },
  {
    icon: "\u{1F310}",
    title: "Global Recognition",
    description:
      "VVG certificates are recognised by WBG's 2000+ member network, NTT Groups corporate partners, and participating university affiliates in UK, USA, EU, and GCC.",
  },
];

export default function AccreditationPage() {
  return (
    <>
      <HeroSection
        badge="4-Tier Accreditation Model · UK Framework"
        title="Accreditation Model"
        subtitle="VVG Academy operates a four-tier accreditation hierarchy — from UK parent accreditation down to affiliated institutions globally. Every level is quality-assured and UK-backed."
        className="pb-12 pt-16"
      />

      {/* 4-Tier Model */}
      <SectionWrapper tag="4-Tier Model" title="Accreditation Hierarchy">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier) => (
            <div
              key={tier.title}
              className={`rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg ${tier.borderColor}`}
            >
              <div className="mb-3 text-[1.7rem]">{tier.icon}</div>
              <h3 className="font-heading text-[1.2rem] font-semibold text-primary">
                {tier.title}
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
                {tier.description}
              </p>
            </div>
          ))}
        </div>
        <InfoBox className="mt-8">
          <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
            To apply for institutional affiliation at Level 3 or 4, visit the{" "}
            <Link
              href="/partnerships"
              className="font-semibold text-secondary"
            >
              Partnership Portal
            </Link>{" "}
            and complete the relevant application form. Affiliation decisions are
            typically communicated within 5–7 business days.
          </p>
        </InfoBox>
      </SectionWrapper>

      {/* Quality Assurance Framework */}
      <SectionWrapper
        variant="light"
        tag="Quality Standards"
        title="Our Quality Assurance Framework"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {qaCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
