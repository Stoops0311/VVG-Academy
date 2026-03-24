import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/sections/section-wrapper";

export const metadata = {
  title: "CEO Programme — EduPreneurX",
  description:
    "A comprehensive, accredited pathway from entrepreneur to certified CEO — spanning ideation, launch, leadership, scale, and governance.",
};

const modules = [
  {
    num: 1,
    title: "Idea to Business",
    description:
      "Market research methodology, customer discovery, problem-solution fit validation, MVP design thinking, lean startup approach, idea stress-testing framework.",
    duration: "4 weeks · Foundation Track",
    color: "gold" as const,
  },
  {
    num: 2,
    title: "Business Model & Finance",
    description:
      "Business Model Canvas, financial modelling, unit economics (CAC, LTV, MRR), pricing strategy, revenue model selection, cash flow management, investor-ready financials.",
    duration: "4 weeks · Finance Track",
    color: "gold" as const,
  },
  {
    num: 3,
    title: "Legal, IP & Company Setup",
    description:
      "Company formation (UK/KSA), intellectual property strategy (patents/trademarks/copyright), shareholder agreements, co-founder terms, director responsibilities, GDPR basics.",
    duration: "3 weeks · Legal Track",
    color: "gold" as const,
  },
  {
    num: 4,
    title: "Fundraising & Investment",
    description:
      "Venture capital landscape, angel investing, crowdfunding, pitch deck mastery (narrative + design), valuation methods (DCF, comparable), cap table, due diligence, term sheet analysis.",
    duration: "4 weeks · Investment Track",
    color: "teal" as const,
  },
  {
    num: 5,
    title: "Leadership & Executive Presence",
    description:
      "CEO mindset, executive communication, board management, building and retaining high-performance teams, organisational design, OKR implementation, conflict resolution at scale.",
    duration: "4 weeks · CEO Track",
    color: "teal" as const,
  },
  {
    num: 6,
    title: "Scale, Global Expansion & Exit",
    description:
      "Product-market fit confirmation, growth hacking strategies, international market entry (UK, KSA, GCC, EU, USA), franchise/licensing models, M&A basics, exit strategy and IPO readiness.",
    duration: "4 weeks · Advanced CEO Track",
    color: "navy" as const,
  },
];

const outcomes = [
  { value: "23 wks", label: "Total Programme Duration" },
  { value: "6", label: "Core Modules" },
  { value: "CEO", label: "Accreditation on Completion" },
  { value: "Live", label: "Projects & Mentoring" },
  { value: "WBG", label: "Network Access (65+ Countries)" },
];

function numBg(color: "gold" | "teal" | "navy") {
  if (color === "gold") return "bg-accent text-primary";
  if (color === "teal") return "bg-secondary text-white";
  return "bg-primary text-accent";
}

function borderColor(color: "gold" | "teal" | "navy") {
  if (color === "gold") return "border-l-accent";
  if (color === "teal") return "border-l-secondary";
  return "border-l-primary";
}

function durationColor(color: "gold" | "teal" | "navy") {
  if (color === "gold") return "text-accent";
  if (color === "teal") return "text-secondary";
  return "text-primary";
}

export default function CeoProgrammePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d0800,#1a0f02,#2a1705)] px-6 pb-12 pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(201,153,42,0.15),transparent_65%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[linear-gradient(90deg,#0d0800,var(--accent),#0E7C7B)]" />
        <div className="relative mx-auto max-w-[1300px]">
          <span className="mb-4 inline-block rounded border border-accent bg-accent/20 px-4 py-1 text-[0.68rem] font-semibold tracking-[3px] text-accent uppercase">
            World&apos;s First · CEO Accreditation Pathway
          </span>
          <h1 className="font-heading text-[2.5rem] font-bold leading-[1.1] text-white lg:text-[2.8rem]">
            The <span className="text-accent">CEO Programme</span>
          </h1>
          <p className="mt-3 max-w-[580px] text-[1.05rem] leading-relaxed text-[#C8A860]">
            A comprehensive, accredited pathway from entrepreneur to certified
            CEO — spanning ideation, launch, leadership, scale, and governance.
          </p>
          <Link href="/edupreneurx/apply" className="mt-6 inline-block">
            <Button className="bg-accent px-8 py-3 font-semibold text-primary hover:bg-accent/90">
              Apply for CEO Programme
            </Button>
          </Link>
        </div>
      </section>

      {/* Curriculum */}
      <SectionWrapper
        tag="Curriculum"
        title="Programme Structure — 6 Core Modules"
      >
        <div className="mb-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <div
              key={mod.num}
              className={`rounded-lg border border-border border-l-4 ${borderColor(mod.color)} bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="mb-3 flex items-center gap-2">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.85rem] font-bold ${numBg(mod.color)}`}
                >
                  {mod.num}
                </div>
                <h3 className="font-heading text-[1.2rem] font-bold text-primary">
                  {mod.title}
                </h3>
              </div>
              <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                {mod.description}
              </p>
              <div
                className={`mt-3 text-[0.78rem] font-semibold ${durationColor(mod.color)}`}
              >
                {mod.duration}
              </div>
            </div>
          ))}
        </div>

        {/* Programme Outcomes */}
        <div className="rounded-lg border border-border bg-muted p-8 text-center">
          <h3 className="font-heading text-[1.5rem] font-bold text-primary">
            Programme Outcomes
          </h3>
          <div className="mt-5 flex flex-wrap justify-center gap-10">
            {outcomes.map((o) => (
              <div key={o.label} className="text-center">
                <div className="font-heading text-[2rem] font-bold text-accent">
                  {o.value}
                </div>
                <div className="text-[0.8rem] text-muted-foreground">
                  {o.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
