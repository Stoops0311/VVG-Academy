import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";

const stats = [
  { value: "17+", label: "Digital IT Platforms" },
  { value: "30+", label: "Years Leadership" },
  { value: "$21.6B", label: "Projects Delivered" },
  { value: "12+", label: "Subsidiary Companies" },
];

const pillars = [
  {
    num: "01",
    icon: "\u{1F393}",
    title: "Training & Certification",
    description:
      "50+ globally recognised professional certification programmes across cybersecurity, cloud, project management, AI/ML, and more.",
  },
  {
    num: "02",
    icon: "\u{1F3C5}",
    title: "Accreditation",
    description:
      "Accrediting institutions, colleges, and programmes under VVG Academy's UK framework with international university collaborations.",
  },
  {
    num: "03",
    icon: "\u{1F680}",
    title: "EduPreneurX CEO Institute",
    description:
      "The world's first accreditation body dedicated to entrepreneurs, startup founders, and CEO-track professionals. Unique globally.",
  },
  {
    num: "04",
    icon: "\u{1F4BB}",
    title: "Digital Platform & AI",
    description:
      "AI-powered LMS, Pixel Prism marketing platform, 17+ owned IT products. Train on real tools with real industry application.",
  },
];

const whyCards = [
  {
    icon: "\u{1F1EC}\u{1F1E7}",
    title: "UK-Accredited Credentials",
    description:
      "All programmes carry internationally recognised UK accreditation, backed by partnerships with leading British and global universities. Credentials accepted worldwide.",
  },
  {
    icon: "\u{1F30D}",
    title: "Global Network — 65+ Countries",
    description:
      "Connected through WBG (33+ divisions), NTT Groups, RGS, WBF, IBF, and FIF. A genuine global professional network spanning 3 decades.",
  },
  {
    icon: "\u{1F916}",
    title: "AI-Powered Learning",
    description:
      "Pixel Prism AI marketing tools, intelligent LMS platform, and AI/ML curriculum modules. Students learn cutting-edge technology on real enterprise tools.",
  },
  {
    icon: "\u{1F3C6}",
    title: "World's First CEO Institute",
    description:
      "EduPreneurX — the first accreditation body globally designed specifically for entrepreneurs and CEO-track professionals. A truly unique proposition.",
  },
  {
    icon: "\u{1F4BC}",
    title: "Industry Placement Links",
    description:
      "Deep connections through NTT Groups, THALES, STC, Ericsson, and corporate training partnerships. Direct pathway from training to employment.",
  },
  {
    icon: "\u{1F3DB}\u{FE0F}",
    title: "Vision 2030 Aligned",
    description:
      "Fully aligned with KSA Vision 2030, NISA/MISA regulatory frameworks, TVTC and HRDF government partnerships for subsidised training.",
  },
];

const ecosystemCards = [
  {
    icon: "\u{1F310}",
    title: "World Business Groups (WBG)",
    description:
      "Parent platform — 33+ divisions, 2000+ members, 65+ countries. UK Company Reg. 14946903. Revenue streams from education, investment, e-commerce, and professional services.",
    link: { text: "Visit WBG", href: "https://www.info.worldbusinessgroups.com/" },
  },
  {
    icon: "\u{1F3E2}",
    title: "NTT Groups",
    description:
      "Parent company of WBG. Eng. Mohammad Shakil serves as Partner & Groups CEO. Delivered $21.6B in technology, infrastructure, and business projects globally.",
    link: { text: "About the Founder", href: "https://www.mshakil.info/" },
  },
  {
    icon: "\u{1F4A1}",
    title: "Vivid Verse Global (VVG)",
    description:
      "UK parent of VVG Academy. Owns 17+ digital platforms including WBG, Site Monitoring, RBRS, eEdu, Vivid Verse Global, ZARS Global, Pixel Prism, and more.",
    link: { text: "Visit VVG", href: "https://www.vividverseglobal.com" },
  },
  {
    icon: "\u{1F680}",
    title: "EduPreneurX / CEO Institute",
    description:
      "World's first entrepreneur accreditation body. Registered under Radiant Global Society (RGS, non-profit UK). The CEO Institute concept — student to CEO, fully accredited.",
    link: { text: "Visit EduPreneurX", href: "https://edupreneurx.com" },
  },
  {
    icon: "\u{1F54C}",
    title: "Radiant Global Society (RGS)",
    description:
      "Non-profit society governing EduPreneurX and multiple social initiatives. Eng. Mohammad Shakil serves as General Secretary. Ethical governance framework.",
  },
  {
    icon: "\u{1F517}",
    title: "International Forums",
    description:
      "World Business Forum (WBF) — VP Shakil. Indian Business Forum (IBF) — Joint Secretary. Foreign Investors Forum (FIF) — Founding Member. Global policy and trade representation.",
  },
];

export default function AcademyHomePage() {
  return (
    <>
      <HeroSection
        badge="UK Registered · CEO Institute · Vision 2030 Aligned"
        title="Shape the Future of"
        accentText="Entrepreneurship"
        titleSuffix=" & Technology"
        subtitle="VVG Academy (Visionary Value Generation Academy) is the UK's pioneering institution for professional certifications, entrepreneurship education, and CEO-level development — globally accredited, locally delivered."
        stats={stats}
      >
        <Link href="/academy/programmes">
          <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
            Explore Programmes
          </Button>
        </Link>
        <Link href="/academy/admissions">
          <Button
            variant="outline"
            className="border-white/40 px-7 py-3 text-white hover:border-accent hover:text-accent"
          >
            Apply Now
          </Button>
        </Link>
      </HeroSection>

      {/* Four Core Pillars */}
      <SectionWrapper
        variant="navy"
        tag="Our Foundation"
        title="Four Core Pillars"
        subtitle="Every service VVG Academy offers flows from four interconnected pillars that together form the most comprehensive educational ecosystem for entrepreneurs and professionals."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-lg border border-white/10 bg-white/[.06] p-6 transition-all hover:border-accent hover:bg-white/10"
            >
              <div className="font-heading text-[2.8rem] font-bold leading-none text-accent/50">
                {pillar.num}
              </div>
              <h3 className="mt-2 font-heading text-[1.15rem] font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-white/60">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Why VVG Academy */}
      <SectionWrapper
        tag="Our Advantage"
        title="Why VVG Academy?"
        subtitle="We are not just a training centre. We are a complete global ecosystem bridging education, technology, and entrepreneurship — powered by 30+ years of leadership experience."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </SectionWrapper>

      {/* The VVG — WBG Network */}
      <SectionWrapper
        variant="light"
        tag="Our Ecosystem"
        title="The VVG — WBG Network"
        subtitle="VVG Academy is one node in a vast global ecosystem. Here is how everything connects."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystemCards.map((card) => (
            <div
              key={card.title}
              className="rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-3 text-[1.7rem]">{card.icon}</div>
              <h3 className="font-heading text-[1.2rem] font-semibold text-primary">
                {card.title}
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
                {card.description}
              </p>
              {card.link && (
                <a
                  href={card.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-[0.8rem] font-medium text-secondary"
                >
                  {card.link.text} &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA Banner */}
      <section className="bg-secondary px-6 py-12">
        <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-[2rem] font-bold text-white">
              Ready to Partner or Enrol?
            </h2>
            <p className="mt-1 text-[0.95rem] text-white/80">
              College agreements, joint ventures, student admissions, and
              corporate training — all available now.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/academy/admissions">
              <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
                Apply / Enrol
              </Button>
            </Link>
            <Link href="/partnerships">
              <Button
                variant="outline"
                className="border-white/50 px-7 py-3 text-white hover:bg-white/10"
              >
                Partnership Forms
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
