import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { ProposalPair } from "@/components/sections/proposal-pair";
import { ProposalAForm } from "@/components/forms/proposal-a-form";

const proposalData = {
  left: {
    tag: "VVG Academy Provides",
    title: "Academic & Brand Contribution",
    variant: "teal" as const,
    items: [
      "Course curriculum design and full delivery support",
      "Qualified lecturers, subject matter experts, and visiting faculty",
      "Accreditation standards and certification issuance",
      "Quality assurance protocols and academic oversight",
      "International university collaboration and dual-certification access",
      "AI-powered marketing tools via Pixel Prism platform",
      "WBG global brand recognition and student attraction",
      "Corporate training lead generation via NTT/WBG network",
    ],
  },
  right: {
    tag: "Partner Institute Provides",
    title: "Local Infrastructure Contribution",
    variant: "navy" as const,
    items: [
      "Physical classroom facilities and equipment",
      "Local reception, admin and student support staff",
      "Student recruitment and local marketing campaigns",
      "Regulatory compliance and local licensing management",
      "Student services and day-to-day administration",
      "Local market intelligence and community outreach",
      "Government/TVTC/HRDF relationship management",
    ],
  },
};

export default function ProposalAPage() {
  return (
    <>
      <HeroSection
        badge="College Agreement Model · Facility & Curriculum Partnership"
        title="Proposal A — College Agreement"
        subtitle="A facility-sharing and curriculum partnership — VVG Academy provides curriculum, instructors, and accreditation. Your institute provides infrastructure, administration, and local market reach."
        className="pb-12 pt-16"
      />

      <SectionWrapper variant="light">
        <ProposalPair left={proposalData.left} right={proposalData.right} />
      </SectionWrapper>

      <SectionWrapper>
        <ProposalAForm />
      </SectionWrapper>
    </>
  );
}
