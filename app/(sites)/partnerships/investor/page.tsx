import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { InvestorForm } from "@/components/forms/investor-form";

const tierCards = [
  {
    icon: "🌱",
    title: "Seed Partner",
    description: "Minimum investment: $1,000\nRevenue share: 5%\nBasic partnership, network access, quarterly updates, WBG membership.",
    borderColor: "border-t-[#374151]",
    featured: false,
  },
  {
    icon: "📈",
    title: "Growth Partner",
    description: "Investment: $50,000\nRevenue share: 15%\nPremium status, board advisory role, monthly CEO calls, co-branding rights.",
    borderColor: "border-t-accent",
    featured: true,
  },
  {
    icon: "🚀",
    title: "Scale Partner",
    description: "Investment: $200,000+\nRevenue share: 25%\nExecutive status, board seat eligibility, CEO access, equity option discussion.",
    borderColor: "border-t-primary",
    featured: false,
  },
];

export default function InvestorPage() {
  return (
    <>
      <HeroSection
        badge="Seed · Growth · Scale · Equity · Revenue Share"
        title="Investor & Promoter Registration"
        subtitle="Register your interest to invest in VVG Academy and the broader WBG ecosystem. Multiple investment tiers from $1,000 to $200,000+ with defined revenue sharing."
        className="pb-12 pt-16"
      />

      <SectionWrapper variant="light">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tierCards.map((card) => (
            <div
              key={card.title}
              className={`rounded-lg border border-border border-t-[3px] ${card.borderColor} ${card.featured ? "bg-gold-light" : "bg-white"} p-6 transition-all hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="mb-3 text-[1.7rem]">{card.icon}</div>
              <h3 className="font-heading text-[1.2rem] font-bold text-primary">
                {card.title}
                {card.featured && (
                  <span className="ml-2 inline-block rounded bg-accent px-2 py-0.5 text-[0.65rem] font-bold text-primary">
                    FEATURED
                  </span>
                )}
              </h3>
              <p className="mt-2 whitespace-pre-line text-[0.88rem] leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <InvestorForm />
      </SectionWrapper>
    </>
  );
}
