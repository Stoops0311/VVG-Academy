import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { NdaForm } from "@/components/forms/nda-form";

const documentCards = [
  {
    icon: "🔒",
    title: "NDA (Non-Disclosure)",
    description: "Immediate protection of proprietary information shared during preliminary discussions. Standard VVG Academy NDA or customised version available.",
  },
  {
    icon: "🤝",
    title: "MOU (Memorandum of Understanding)",
    description: "Non-binding framework document outlining the general intent, roles, and scope of a proposed partnership — precedes the formal Principal Agreement.",
  },
  {
    icon: "📋",
    title: "Principal Agreement",
    description: "Full legally binding partnership agreement — defines ownership, revenue sharing, IP rights, governance, dispute resolution, and exit clauses.",
  },
];

export default function NdaPage() {
  return (
    <>
      <HeroSection
        badge="Non-Disclosure Agreement · MOU · Principal Agreement"
        title="NDA & Contract Request"
        subtitle="Request a formal NDA, Memorandum of Understanding (MOU), or Principal Agreement before proceeding with any business discussion with VVG Academy."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documentCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
        <NdaForm />
      </SectionWrapper>
    </>
  );
}
