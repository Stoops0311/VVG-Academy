import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";

const entities = [
  {
    icon: "🏢",
    title: "NTT Groups",
    description:
      "Parent company of the entire ecosystem. Eng. Mohammad Shakil serves as Partner & Groups CEO. $21.6B in delivered projects. Technology, infrastructure, and business services globally.",
    href: "/about-wbg/ntt",
    externalHref: "https://www.mshakil.info/",
    externalLabel: "mshakil.info",
    borderColor: "border-t-primary",
  },
  {
    icon: "🌐",
    title: "World Business Groups (WBG)",
    description:
      "UK Company Reg. 14946903. Subsidiary of NTT Groups. 33+ divisions, 2000+ members, 65+ countries. Education, investment, e-commerce, networking, professional services, and technology.",
    href: "/about-wbg/wbg",
    externalHref: "https://www.info.worldbusinessgroups.com/",
    externalLabel: "worldbusinessgroups.com",
    borderColor: "border-t-accent",
  },
  {
    icon: "💡",
    title: "Vivid Verse Global (VVG)",
    description:
      "UK parent of VVG Academy and 17+ digital platforms. Products include: WBG, RBRS, eEdu, ZARS, Pixel Prism, Site Monitoring, Royal Networks. Technology product development.",
    href: "/about-wbg/platforms",
    externalHref: "https://www.vividverseglobal.com",
    externalLabel: "vividverseglobal.com",
    borderColor: "border-t-secondary",
  },
];

export default function AboutWbgPage() {
  return (
    <>
      <HeroSection
        badge="UK Reg. 14946903 · Est. 2011 · 65+ Countries · 33+ Divisions"
        title="The WBG — VVG"
        accentText="Corporate Ecosystem"
        subtitle="World Business Groups (WBG) and Vivid Verse Global (VVG) — part of the NTT Groups ecosystem led by Eng. Mohammad Shakil. UK-registered, globally operating across education, investment, technology, and business services."
        stats={[
          { value: "33+", label: "Business Divisions" },
          { value: "65+", label: "Countries Active" },
          { value: "2000+", label: "Members Globally" },
          { value: "$1B", label: "Valuation Target 2030" },
        ]}
      >
        <Link href="/about-wbg/wbg">
          <Button className="bg-accent px-6 py-3 font-semibold text-primary hover:bg-accent/90">
            WBG Divisions
          </Button>
        </Link>
        <Link href="/about-wbg/platforms">
          <Button
            variant="outline"
            className="border-white/30 px-6 py-3 text-white hover:bg-white/10"
          >
            17+ Platforms
          </Button>
        </Link>
      </HeroSection>

      <SectionWrapper variant="light" tag="The Ecosystem" title="Three Interconnected Entities">
        <div className="grid gap-6 md:grid-cols-3">
          {entities.map((entity) => (
            <div
              key={entity.title}
              className={`rounded-lg border border-border border-t-4 ${entity.borderColor} bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:border-accent`}
            >
              <div className="mb-3 text-[1.7rem]">{entity.icon}</div>
              <h3 className="font-heading text-[1.2rem] font-bold text-primary">
                {entity.title}
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
                {entity.description}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href={entity.href}
                  className="text-[0.82rem] font-medium text-secondary hover:text-accent"
                >
                  Learn More &rarr;
                </Link>
                <a
                  href={entity.externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.8rem] text-secondary"
                >
                  {entity.externalLabel} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
