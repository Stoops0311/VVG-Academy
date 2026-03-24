import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { GoldCard } from "@/components/cards/gold-card";
import { JourneyStep } from "@/components/cards/journey-step";

export const metadata = {
  title: "EduPreneurX — The World's First CEO Institute",
  description:
    "The world's first accreditation body for Entrepreneurs, Startup Founders, and aspiring CEOs. From Student to Startup to CEO.",
};

const valueProps = [
  {
    number: "01",
    title: "First Ever CEO Accreditation",
    description:
      "No institution globally has built a formal accreditation framework for entrepreneurs and CEOs. EduPreneurX fills this void with a rigorous, structured CEO certification pathway.",
  },
  {
    number: "02",
    title: "UK-Registered & Non-Profit",
    description:
      "Registered under Radiant Global Society (RGS), a UK non-profit society. This governance structure ensures ethical, mission-driven operations free from commercial distortion.",
  },
  {
    number: "03",
    title: "Complete Entrepreneur Journey",
    description:
      "From first business idea to certified CEO — EduPreneurX covers the full lifecycle. Student → Professional → Entrepreneur → Leader → CEO. Every stage, accredited.",
  },
  {
    number: "04",
    title: "Global Network Access",
    description:
      "Access to the WBG network (65+ countries, 2000+ members), NTT Groups corporate ecosystem, RGS, WBF, IBF, and FIF — real doors, real opportunities.",
  },
  {
    number: "05",
    title: "Technology-Powered",
    description:
      "Pixel Prism AI tools, 17+ real enterprise platforms to learn on, AI/ML modules integrated throughout. Entrepreneurs don't just study technology — they use it.",
  },
  {
    number: "06",
    title: "Vision 2030 Aligned",
    description:
      "Entrepreneurship is at the heart of Saudi Arabia's Vision 2030. EduPreneurX is the perfect partner for KSA's transformation — empowering the country's next CEO generation.",
  },
];

const journeySteps = [
  {
    stage: "Stage 01",
    letter: "S",
    title: "Student",
    description:
      "Foundation business skills, entrepreneurship awareness, innovation mindset",
  },
  {
    stage: "Stage 02",
    letter: "P",
    title: "Professional",
    description:
      "Industry certifications, management skills, career development",
  },
  {
    stage: "Stage 03",
    letter: "E",
    title: "Entrepreneur",
    description:
      "Startup strategy, business model design, fundraising, MVP launch",
  },
  {
    stage: "Stage 04",
    letter: "L",
    title: "Leader",
    description:
      "Executive presence, team building, OKRs, scaling operations",
  },
  {
    stage: "Stage 05",
    letter: "C",
    title: "CEO",
    description:
      "EduPreneurX CEO Accreditation — global recognition, board-level credentials",
    highlight: true,
  },
];

export default function EduPreneurXHome() {
  return (
    <>
      {/* Hero — dark gold/brown gradient unique to EduPreneurX */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d0800,#1a0f02,#2a1705)] px-6 pb-16 pt-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(201,153,42,0.15),transparent_65%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[linear-gradient(90deg,#0d0800,var(--accent),#0E7C7B)]" />
        <div className="relative mx-auto max-w-[1300px]">
          <span className="mb-4 inline-block rounded border border-accent bg-accent/20 px-4 py-1 text-[0.68rem] font-semibold tracking-[3px] text-accent uppercase">
            World&apos;s First · UK Registered · Under Radiant Global Society
          </span>
          <h1 className="animate-fade-up font-heading text-[2.8rem] font-bold leading-[1.1] text-white lg:text-[4rem]">
            EduPreneurX
            <br />
            <span className="text-accent">The CEO Institute</span>
          </h1>
          <p className="animate-fade-up delay-1 mx-auto mt-3 max-w-[620px] text-[1.05rem] leading-relaxed text-[#C8A860]">
            The world&apos;s first accreditation body specifically designed for
            Entrepreneurs, Startup Founders, and aspiring CEOs. From Student to
            Startup to CEO — all under a single, globally recognised
            accreditation framework. Registered in the UK under Radiant Global
            Society (RGS).
          </p>
          <div className="animate-fade-up delay-2 mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/edupreneurx/apply">
              <Button className="bg-accent px-8 py-3 font-semibold text-primary hover:bg-accent/90">
                Apply to CEO Programme
              </Button>
            </Link>
            <Link href="/edupreneurx/about">
              <Button
                variant="outline"
                className="border-accent/50 px-8 py-3 text-accent hover:bg-accent/10"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* What Makes Us Unique */}
      <SectionWrapper
        variant="navy"
        tag="What Makes Us Unique"
        title="The World Has No Other Institution Like This"
        subtitle="Every existing accreditation body certifies knowledge. EduPreneurX certifies the most critical trait of the 21st century — the ability to create, lead, and scale."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {valueProps.map((vp) => (
            <GoldCard
              key={vp.number}
              number={vp.number}
              title={vp.title}
              description={vp.description}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* Journey Preview */}
      <SectionWrapper
        tag="The Journey"
        title="Student → Professional → Entrepreneur → Leader → CEO"
        subtitle="EduPreneurX maps a clear, accredited pathway from day one as a student to achieving CEO-level certification. Every stage has defined milestones, assessments, and credentials."
      >
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {/* Connecting line (desktop only) */}
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-[27px] z-0 hidden h-0.5 bg-gradient-to-r from-accent to-secondary lg:block" />
          {journeySteps.map((step) => (
            <JourneyStep
              key={step.stage}
              stage={step.stage}
              letter={step.letter}
              title={step.title}
              description={step.description}
              highlight={step.highlight}
              className="relative z-10"
            />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/edupreneurx/ceo-programme">
            <Button className="bg-accent px-8 py-3 font-semibold text-primary hover:bg-accent/90">
              Explore CEO Programme →
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
