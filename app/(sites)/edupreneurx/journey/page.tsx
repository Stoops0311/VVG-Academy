import { SectionWrapper } from "@/components/sections/section-wrapper";

export const metadata = {
  title: "Entrepreneur Journey — EduPreneurX",
  description:
    "EduPreneurX maps every stage of the entrepreneurial lifecycle — from first business thought to board-level CEO — with a formal accreditation at each stage.",
};

const stages = [
  {
    letter: "S",
    number: "01",
    title: "Student",
    description:
      "Entry point for any student, graduate, or school-leaver. Focus on entrepreneurship awareness, innovation mindset, business fundamentals, and identifying personal strengths and gaps.",
    tags: [
      "Innovation Mindset",
      "Business Fundamentals",
      "Digital Literacy",
      "Personal Branding",
    ],
    color: "bg-accent text-primary",
    border: "border-l-accent",
  },
  {
    letter: "P",
    number: "02",
    title: "Professional",
    description:
      "Working professionals looking to pivot or launch. Combines industry certifications (from VVG Academy's portfolio) with entrepreneurship modules — building credibility and domain expertise.",
    tags: [
      "Industry Certifications",
      "Management Skills",
      "Network Building",
      "Career Strategy",
    ],
    color: "bg-secondary text-white",
    border: "border-l-secondary",
  },
  {
    letter: "E",
    number: "03",
    title: "Entrepreneur",
    description:
      "Core entrepreneurship track. Business model design, legal setup, MVP development, first customer acquisition, early-stage fundraising, and building a founding team.",
    tags: [
      "Business Model Canvas",
      "MVP Launch",
      "Angel Funding",
      "First Customers",
      "Legal Entity",
    ],
    color: "bg-[#7C3AED] text-white",
    border: "border-l-[#7C3AED]",
  },
  {
    letter: "L",
    number: "04",
    title: "Leader",
    description:
      "Scaling businesses require leaders, not just founders. This stage covers executive presence, building boards, Series A+ fundraising, operational excellence, international expansion strategy.",
    tags: [
      "Executive Leadership",
      "Series A/B",
      "Board Management",
      "OKRs",
      "Global Expansion",
    ],
    color: "bg-primary text-accent",
    border: "border-l-primary",
  },
  {
    letter: "C",
    number: "05",
    title: "CEO (EduPreneurX Accreditation)",
    description:
      "The pinnacle. EduPreneurX CEO Accreditation is awarded to candidates who complete all prior stages, present a validated business portfolio, and pass the CEO Assessment Panel. Globally recognised. Board-level credential.",
    tags: [
      "EduPreneurX CEO Certificate",
      "Portfolio Assessment",
      "CEO Panel Review",
      "WBG Network Access",
    ],
    highlight: true,
    color: "bg-gradient-to-br from-accent to-[#8B6914] text-primary",
    border: "border-accent",
  },
];

export default function JourneyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d0800,#1a0f02,#2a1705)] px-6 pb-12 pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(201,153,42,0.15),transparent_65%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[linear-gradient(90deg,#0d0800,var(--accent),#0E7C7B)]" />
        <div className="relative mx-auto max-w-[1300px]">
          <span className="mb-4 inline-block rounded border border-accent bg-accent/20 px-4 py-1 text-[0.68rem] font-semibold tracking-[3px] text-accent uppercase">
            5-Stage Accredited Pathway
          </span>
          <h1 className="font-heading text-[2.5rem] font-bold leading-[1.1] text-white lg:text-[2.8rem]">
            The <span className="text-accent">Entrepreneur Journey</span>
          </h1>
          <p className="mt-3 max-w-[600px] text-[1.05rem] leading-relaxed text-[#C8A860]">
            EduPreneurX maps every stage of the entrepreneurial lifecycle — from
            first business thought to board-level CEO — with a formal
            accreditation at each stage.
          </p>
        </div>
      </section>

      {/* Journey Stages */}
      <SectionWrapper>
        <div className="flex flex-col gap-8">
          {stages.map((stage) => (
            <div
              key={stage.number}
              className={`grid items-start gap-8 rounded-xl p-8 md:grid-cols-[80px_1fr] ${
                stage.highlight
                  ? "border border-accent bg-gold-light"
                  : `border-l-[5px] ${stage.border} bg-muted`
              }`}
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full font-heading text-[1.5rem] font-bold ${stage.color}`}
              >
                {stage.letter}
              </div>
              <div>
                <h3 className="mb-1 font-heading text-[1.5rem] font-bold text-primary">
                  Stage {stage.number} — {stage.title}
                </h3>
                <p className="mb-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {stage.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stage.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full border px-3 py-0.5 text-[0.73rem] ${
                        stage.highlight && tag === "EduPreneurX CEO Certificate"
                          ? "border-accent bg-accent font-bold text-primary"
                          : "border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
