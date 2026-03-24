import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { InfoBox } from "@/components/cards/info-box";

export const metadata = {
  title: "About — EduPreneurX CEO Institute",
  description:
    "The origin, vision, governance, and structure of EduPreneurX — the world's first accreditation body for entrepreneurs.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d0800,#1a0f02,#2a1705)] px-6 pb-12 pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(201,153,42,0.15),transparent_65%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[linear-gradient(90deg,#0d0800,var(--accent),#0E7C7B)]" />
        <div className="relative mx-auto max-w-[1300px]">
          <span className="mb-4 inline-block rounded border border-accent bg-accent/20 px-4 py-1 text-[0.68rem] font-semibold tracking-[3px] text-accent uppercase">
            About EduPreneurX
          </span>
          <h1 className="font-heading text-[2.5rem] font-bold leading-[1.1] text-white lg:text-[3rem]">
            About the
            <br />
            <span className="text-accent">CEO Institute</span>
          </h1>
          <p className="mt-3 max-w-[620px] text-[1.05rem] leading-relaxed text-[#C8A860]">
            The origin, vision, governance, and structure of EduPreneurX — the
            world&apos;s first accreditation body for entrepreneurs.
          </p>
        </div>
      </section>

      {/* Origin Section */}
      <SectionWrapper>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
              Origin
            </p>
            <h2 className="font-heading text-[2.2rem] font-bold leading-tight text-primary">
              How EduPreneurX Was Born
            </h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted-foreground">
              EduPreneurX emerged from a simple but profound observation by Eng.
              Mohammad Shakil: the global education system extensively accredits
              academic knowledge, professional skills, and technical
              competencies — but almost completely ignores the most
              transformative capability of the modern economy:{" "}
              <strong>entrepreneurship</strong>.
            </p>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted-foreground">
              Anyone can be certified as a Project Manager (PMP) or an Engineer
              (CEng). But nowhere on earth could an entrepreneur get formal
              accreditation for their journey from idea to CEO. EduPreneurX was
              founded to fill this gap — creating the world&apos;s first
              structured, globally-recognised accreditation pathway specifically
              for founders and CEOs.
            </p>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted-foreground">
              Registered under the Radiant Global Society (RGS) in the UK — a
              non-profit society governed by Eng. Mohammad Shakil as General
              Secretary — EduPreneurX operates with a mission-first mandate:
              empowering the next generation of global entrepreneurs, regardless
              of geography, background, or nationality.
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <FeatureCard
              icon="🏛️"
              title="Radiant Global Society (RGS)"
              description="EduPreneurX is registered under RGS — a UK-registered non-profit society with a mandate for social and educational advancement globally. This governance structure ensures ethical, long-term, mission-aligned operations."
              className="border-t-[3px] border-t-accent"
            />
            <FeatureCard
              icon="🌍"
              title="Global Mandate"
              description="EduPreneurX is designed to operate globally — through direct delivery and through affiliated institutions. Any college, university, or training institute can apply to deliver EduPreneurX programmes under licence."
              className="border-t-[3px] border-t-secondary"
            />
            <InfoBox variant="teal">
              <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                Live website:{" "}
                <a
                  href="https://edupreneurx.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-secondary hover:underline"
                >
                  edupreneurx.com ↗
                </a>{" "}
                — for the current live EduPreneurX portal.
              </p>
            </InfoBox>
          </div>
        </div>
      </SectionWrapper>

      {/* Governance Section */}
      <SectionWrapper
        variant="light"
        tag="Governance"
        title="Structure & Governance"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon="📜"
            title="Non-Profit Governance"
            description="Operating under Radiant Global Society (RGS), EduPreneurX is mandated to reinvest surpluses into programme development, scholarship provision, and global reach expansion."
          />
          <FeatureCard
            icon="🤝"
            title="Affiliated Delivery Partners"
            description="Institutions can become EduPreneurX Affiliated Delivery Partners — licensed to deliver the CEO programme under VVG Academy's quality standards and EduPreneurX branding."
          />
          <FeatureCard
            icon="🎓"
            title="Academic Council"
            description="Programme content is governed by an Academic Council comprising industry practitioners, business leaders, and entrepreneurship educators from multiple countries."
          />
        </div>
      </SectionWrapper>
    </>
  );
}
