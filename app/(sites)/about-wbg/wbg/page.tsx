import { SectionWrapper } from "@/components/sections/section-wrapper";
import { InfoBox } from "@/components/cards/info-box";

const divisionClusters = [
  {
    letter: "A",
    title: "Global & Networking Division",
    variant: "gold" as const,
    divisions: [
      "WBG Global — Primary registration and networking platform",
      "WBG International — Registered member exclusive hub",
      "WBG Networks — Leadership and B2G/G2G connections",
      "World Business Forum (WBF) — Professional networking forum",
      "World Business Club (WBC) — Elite social & business club",
    ],
  },
  {
    letter: "B",
    title: "Society & Education Division",
    variant: "gold" as const,
    divisions: [
      "WBG Society — Mentorship and education platform",
      "WBG Education (eEdu) — 70+ business courses",
      "Training Portal — Professional certifications",
      "MISA Investor Society — Saudi Arabia investment focus",
      "Future Leader Program — 3-year development programme",
    ],
  },
  {
    letter: "C",
    title: "Commerce & Services Division",
    variant: "gold" as const,
    divisions: [
      "WBG Global Mall — E-commerce marketplace (2000+ products)",
      "WBG Global Services — Professional services (100+ services)",
      "RBRS Solutions — Remote Back Office Resources & Solutions",
    ],
  },
  {
    letter: "D",
    title: "Investment & Partnerships Division",
    variant: "teal" as const,
    divisions: [
      "WBG Investment — Direct investment platform ($1K–$200K)",
      "WBG Partners — Strategic partnership platform",
      "WBG Shareholders — Shareholder network management",
      "WBG Associates — Global affiliate programme",
    ],
  },
  {
    letter: "E",
    title: "Elite & Royal Networks Division",
    variant: "teal" as const,
    divisions: [
      "The Royal Networks — Ultra-exclusive platform for UHNW individuals",
      "Royal Connections — Premium networking for elite members",
      "WBG Elite Circle — C-level executive membership",
    ],
  },
  {
    letter: "F",
    title: "Technology & Infrastructure Division",
    variant: "teal" as const,
    divisions: [
      "WBG Business Tools — AI and automation business suite",
      "WBG Cloud Services — Hosting and cloud solutions",
      "WBG Certificates — Digital certificate generation system",
      "WBG Knowledge Bank — Business research and intelligence hub",
      "INRE Platform — Integrated networking and relationship engine",
      "WBG Business Chamber — Virtual and physical chamber services",
    ],
  },
];

export default function WbgDivisionsPage() {
  return (
    <SectionWrapper
      tag="Business Divisions"
      title="WBG's 33+ Divisions"
      subtitle="World Business Groups operates through six major division clusters — each serving a distinct segment of the global business ecosystem."
      className="pt-8"
    >
      <div className="grid gap-8 md:grid-cols-2">
        {/* Left column: A, B, C */}
        <div className="flex flex-col gap-8">
          {divisionClusters.slice(0, 3).map((cluster) => (
            <div key={cluster.letter}>
              <h3
                className={`mb-4 border-l-4 pl-3 font-heading text-[1.35rem] font-bold text-primary ${
                  cluster.variant === "gold"
                    ? "border-accent"
                    : "border-secondary"
                }`}
              >
                {cluster.letter}. {cluster.title}
              </h3>
              <div className="flex flex-col gap-2">
                {cluster.divisions.map((division) => (
                  <InfoBox
                    key={division}
                    variant={cluster.variant}
                    className="px-4 py-2.5 text-[0.88rem] text-muted-foreground"
                  >
                    {division}
                  </InfoBox>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right column: D, E, F */}
        <div className="flex flex-col gap-8">
          {divisionClusters.slice(3).map((cluster) => (
            <div key={cluster.letter}>
              <h3
                className={`mb-4 border-l-4 pl-3 font-heading text-[1.35rem] font-bold text-primary ${
                  cluster.variant === "gold"
                    ? "border-accent"
                    : "border-secondary"
                }`}
              >
                {cluster.letter}. {cluster.title}
              </h3>
              <div className="flex flex-col gap-2">
                {cluster.divisions.map((division) => (
                  <InfoBox
                    key={division}
                    variant={cluster.variant}
                    className="px-4 py-2.5 text-[0.88rem] text-muted-foreground"
                  >
                    {division}
                  </InfoBox>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
