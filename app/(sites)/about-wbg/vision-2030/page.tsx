import { SectionWrapper } from "@/components/sections/section-wrapper";
import { InfoBox } from "@/components/cards/info-box";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const opportunities = [
  {
    label: "60%+",
    text: "of Saudi Arabia's population is under 35 — creating massive, sustained demand for professional education and vocational training over the next decade.",
  },
  {
    label: "Saudization (Nitaqat)",
    text: "mandates drive demand for locally delivered, certified training programmes that qualify Saudi nationals for private sector roles.",
  },
  {
    label: "TVTC & HRDF",
    text: "— government bodies providing subsidised training funding. VVG Academy programmes are positioned for TVTC registration and HRDF subsidy approval.",
  },
  {
    label: "NISA / MISA Compliance",
    text: "— VVG Academy's Proposal B JV model provides a clear pathway to NISA-compliant operations in Saudi Arabia, aligned with MISA foreign investment guidelines.",
  },
];

const visionData = [
  {
    pillar: "Human Capital Development",
    contribution:
      "50+ professional certification programmes. 10 domains. CEO Institute. Corporate training.",
  },
  {
    pillar: "Knowledge Economy",
    contribution:
      "AI/ML, Cybersecurity, Cloud, Data Science — all high-priority sectors in KSA's 2030 economic diversification.",
  },
  {
    pillar: "Saudization (Nitaqat)",
    contribution:
      "Locally delivered, NISA-compliant certification. Directly supports Saudi nationals' qualification for private sector roles.",
  },
  {
    pillar: "SME & Entrepreneurship",
    contribution:
      "EduPreneurX CEO Institute — empowering the next generation of Saudi entrepreneurs, startups, and SME leaders.",
  },
  {
    pillar: "FDI & Investment",
    contribution:
      "WBG investment platform, Proposal B JV model — bringing UK educational IP and investment into KSA.",
  },
  {
    pillar: "Quality Standards",
    contribution:
      "UK-accredited credentials, internationally recognised certifications, quality assurance framework.",
  },
];

export default function Vision2030Page() {
  return (
    <>
      <section className="relative bg-primary px-6 pb-12 pt-8">
        <div className="mx-auto max-w-[1300px]">
          <span className="mb-4 inline-block rounded border border-accent/40 px-3 py-1 text-[0.7rem] font-semibold tracking-[3px] text-accent uppercase">
            Saudi Arabia · Human Capital · Saudization · NISA
          </span>
          <h1 className="font-heading text-[2.8rem] font-bold text-white">
            Vision 2030 Alignment
          </h1>
          <p className="mt-3 max-w-xl text-[1rem] leading-relaxed text-white/60">
            VVG Academy and the WBG ecosystem are deeply aligned with Saudi
            Arabia&apos;s Vision 2030 — providing the education, technology, and
            investment infrastructure the Kingdom needs.
          </p>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid items-start gap-10 md:grid-cols-2">
          {/* Left: Opportunity */}
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-secondary uppercase">
              The Opportunity
            </p>
            <h2 className="font-heading text-[2.2rem] font-bold leading-tight text-primary">
              Saudi Arabia — The Market
            </h2>
            <div className="mt-6 flex flex-col gap-4">
              {opportunities.map((item) => (
                <InfoBox key={item.label} variant="gold">
                  <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">{item.label}</strong>{" "}
                    {item.text}
                  </p>
                </InfoBox>
              ))}
            </div>
          </div>

          {/* Right: Data Table */}
          <div className="overflow-hidden rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary">
                  <TableHead className="text-[0.82rem] font-semibold tracking-wider text-white">
                    Vision 2030 Pillar
                  </TableHead>
                  <TableHead className="text-[0.82rem] font-semibold tracking-wider text-white">
                    VVG Academy Contribution
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visionData.map((row, i) => (
                  <TableRow
                    key={row.pillar}
                    className={i % 2 === 1 ? "bg-muted/50" : ""}
                  >
                    <TableCell className="whitespace-normal py-3 align-top text-[0.86rem] font-semibold text-foreground">
                      {row.pillar}
                    </TableCell>
                    <TableCell className="whitespace-normal py-3 align-top text-[0.86rem] text-muted-foreground">
                      {row.contribution}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
