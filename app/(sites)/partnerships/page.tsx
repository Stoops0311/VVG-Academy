import Link from "next/link";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { Roadmap } from "@/components/sections/roadmap";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "8+", label: "Partnership Types" },
  { value: "24–48h", label: "Response Time" },
  { value: "KSA/GCC", label: "Primary Market" },
  { value: "NDA", label: "Protected Process" },
];

const partnershipCards = [
  {
    icon: "🏫",
    title: "Proposal A",
    description: "College Agreement — facility & curriculum sharing partnership. Rapid deployment with existing infrastructure.",
    tag: "Colleges · Training Institutes",
    href: "/partnerships/proposal-a",
    borderColor: "border-t-secondary",
    tagColor: "text-secondary",
  },
  {
    icon: "🤝",
    title: "Proposal B",
    description: "Joint Venture — dedicated VVG Academy branch with joint ownership, NISA licensing, and profit-sharing.",
    tag: "JV Partners · KSA Branch",
    href: "/partnerships/proposal-b",
    borderColor: "border-t-primary",
    tagColor: "text-primary",
  },
  {
    icon: "📜",
    title: "College Affiliation",
    description: "Institutional affiliation for colleges and universities wanting to deliver VVG Academy certified programmes.",
    tag: "Colleges · Universities",
    href: "/partnerships/college-affiliation",
    borderColor: "border-t-[#7C3AED]",
    tagColor: "text-[#7C3AED]",
  },
  {
    icon: "🎓",
    title: "University Partners",
    description: "Academic partnerships for dual-certification pathways, curriculum collaboration, and student exchange.",
    tag: "Universities Globally",
    href: "/partnerships/university",
    borderColor: "border-t-[#059669]",
    tagColor: "text-[#059669]",
  },
  {
    icon: "💰",
    title: "Investor / Promoter",
    description: "Investment opportunities in VVG Academy and the WBG ecosystem. Seed, growth, and scale-up tiers.",
    tag: "Investors · Promoters",
    href: "/partnerships/investor",
    borderColor: "border-t-accent",
    tagColor: "text-accent",
  },
  {
    icon: "💻",
    title: "Product Partners",
    description: "Partners who want to integrate or distribute VVG/WBG digital products, platforms, and tools.",
    tag: "IT Partners · Distributors",
    href: "/partnerships/product-partner",
    borderColor: "border-t-secondary",
    tagColor: "text-secondary",
  },
  {
    icon: "🏢",
    title: "Corporate Training",
    description: "Corporate training agreements for employee upskilling — custom cohorts, scheduling, and pricing.",
    tag: "Enterprises · HR Teams",
    href: "/partnerships/corporate",
    borderColor: "border-t-[#DC2626]",
    tagColor: "text-[#DC2626]",
  },
  {
    icon: "🔒",
    title: "NDA / Contract Request",
    description: "Request a formal Non-Disclosure Agreement before proceeding with any partnership discussion.",
    tag: "Legal Documents",
    href: "/partnerships/nda",
    borderColor: "border-t-[#374151]",
    tagColor: "text-[#374151]",
  },
];

const roadmapSteps = [
  {
    phase: "Step 1",
    time: "Immediate",
    title: "Submit Application Form",
    description: "Choose your partnership type above and complete the relevant form. All forms are routed securely to VVG Academy leadership.",
  },
  {
    phase: "Step 2",
    time: "24–48h",
    title: "Initial Response & NDA",
    description: "VVG Academy team reviews your application and responds with initial feedback. NDA executed if required before sharing proprietary details.",
  },
  {
    phase: "Step 3",
    time: "Week 1–2",
    title: "Detailed Discussion & MOU",
    description: "Detailed negotiation of terms, roles, and responsibilities. Non-binding MOU drafted and signed by both parties.",
  },
  {
    phase: "Step 4",
    time: "Week 3–6",
    title: "Principal Agreement",
    description: "Full legally binding Principal Agreement executed — defining ownership, revenue, IP rights, governance, and exit clauses.",
  },
  {
    phase: "Step 5",
    time: "Ongoing",
    title: "Operational Launch & Growth",
    description: "Partnership goes live. Quarterly reviews, KPI tracking, and ongoing strategic alignment sessions.",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <HeroSection
        badge="College Partners · Investors · Universities · Corporate · NDA"
        title="All Partnership"
        accentText="Forms & Proposals"
        subtitle="Complete dedicated application forms for every type of partnership with VVG Academy — from college agreements and joint ventures to investor registration, product partnerships, and NDA requests. Each form routes directly to the VVG Academy leadership team."
        stats={stats}
      >
        <Link href="/partnerships/proposal-a">
          <Button className="bg-accent px-6 py-3 font-semibold text-primary hover:bg-accent/90">
            Proposal A — College
          </Button>
        </Link>
        <Link href="/partnerships/proposal-b">
          <Button variant="outline" className="border-white/30 px-6 py-3 text-white hover:bg-white/10">
            Proposal B — JV
          </Button>
        </Link>
      </HeroSection>

      <SectionWrapper tag="All Partnership Types" title="Choose Your Partnership Category">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partnershipCards.map((card) => (
            <Link key={card.href} href={card.href}>
              <div
                className={`cursor-pointer rounded-lg border border-border border-t-[3px] ${card.borderColor} bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg`}
              >
                <div className="mb-3 text-[1.7rem]">{card.icon}</div>
                <h3 className="font-heading text-[1.2rem] font-bold text-primary">
                  {card.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <div className={`mt-3 text-[0.78rem] font-semibold ${card.tagColor}`}>
                  {card.tag} →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper variant="light" tag="Legal Framework" title="Partnership Process">
        <Roadmap items={roadmapSteps} />
      </SectionWrapper>
    </>
  );
}
