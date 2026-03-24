import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { ProposalBForm } from "@/components/forms/proposal-b-form";

const jvCards = [
  {
    icon: "🏢",
    title: "Legal Entity",
    description: 'New joint entity: "VVG Academy — Saudi Arabia" (or agreed variant). Operating under full VVG Academy branding and UK accreditation framework.',
  },
  {
    icon: "🇸🇦",
    title: "NISA / MISA Licensing",
    description: "Joint NISA license conversion via MISA. Existing sponsor licenses can be converted. This structure enables additional partners to be onboarded under the same framework.",
  },
  {
    icon: "📊",
    title: "Revenue Model",
    description: "All revenues flow into the joint entity. After operating costs, net profits distributed per agreed ownership ratio. Exact split formalised in Principal Agreement.",
  },
  {
    icon: "👥",
    title: "Governance",
    description: "Joint Board of Directors. VVG Academy leads academic strategy and brand. Partner leads local operations, admin, and regulatory compliance.",
  },
  {
    icon: "📈",
    title: "GCC Expansion",
    description: "The joint entity structure is designed to scale across GCC — same license framework enables UAE, Qatar, Kuwait, Bahrain expansion with minimal additional friction.",
  },
  {
    icon: "🌐",
    title: "Global Network",
    description: "Joint venture gains access to the full WBG ecosystem (65+ countries), NTT Groups corporate network, and VVG Academy's university partnerships for immediate credibility.",
  },
];

export default function ProposalBPage() {
  return (
    <>
      <HeroSection
        badge="Joint Venture Model · NISA · MISA · KSA Branch"
        title="Proposal B — Joint Venture"
        subtitle='Establish a dedicated "VVG Academy — Saudi Arabia" branch as a jointly owned entity with full VVG branding, NISA licensing, and shared governance and profit-sharing.'
        className="pb-12 pt-16"
      />

      <SectionWrapper variant="light">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jvCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <ProposalBForm />
      </SectionWrapper>
    </>
  );
}
