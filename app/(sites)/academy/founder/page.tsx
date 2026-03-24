import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";

const tags = [
  "M.Tech – Computer Science",
  "MBA",
  "PMP (Boston Univ.)",
  "CPTE – ABEP",
  "IEEE Member",
  "30+ Years Leadership",
  "$21.6B Projects",
  "17+ Digital Platforms",
];

const credentials = [
  {
    label: "Academic",
    value: "M.Tech (CS&E) · MBA · B.E. (Electronics & Telecom)",
  },
  {
    label: "Professional",
    value: "PMP (PMI, Boston Univ.) · CPTE (ABEP) · Java 2.0 · CCNA · Sun Solaris",
  },
  {
    label: "Former Employers",
    value:
      "THALES · STESA International · Saudi Telecom (STC) · AOTS · Ericsson India · HCL India",
  },
  {
    label: "Memberships",
    value: "IEEE (USA) · IETE · IE · IA India",
  },
];

export default function FounderPage() {
  return (
    <SectionWrapper tag="Leadership" title="Eng. Mohammad Shakil — Founder">
      {/* Leader Card */}
      <div className="mb-10 grid gap-8 rounded-xl border border-border bg-white p-8 shadow-sm md:grid-cols-[180px_1fr]">
        <div className="flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary font-heading text-[3.5rem] font-bold text-accent">
          MS
        </div>
        <div>
          <h3 className="font-heading text-[1.9rem] font-bold text-primary">
            Eng. Mohammad Shakil
          </h3>
          <p className="mt-1 text-[0.82rem] font-medium leading-relaxed text-secondary">
            Partner &amp; Groups CEO, NTT Groups &nbsp;&middot;&nbsp; Vice
            President, World Business Groups (WBG) &nbsp;&middot;&nbsp; Founder
            &amp; Director, VVG Academy (UK) &nbsp;&middot;&nbsp; Director of 12
            Subsidiary Companies
          </p>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-muted px-3 py-0.5 text-[0.73rem] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Bio paragraphs */}
          <p className="mt-4 text-[0.9rem] leading-relaxed text-muted-foreground">
            Mohammad Shakil is a distinguished global business leader, strategic
            visionary, and influential entrepreneur with over three decades of
            executive leadership experience spanning multiple industries. As
            Partner &amp; Groups CEO of NTT Groups and Vice President of World
            Business Groups (WBG), he has been instrumental in shaping global
            business landscapes, forging high-impact partnerships, and driving
            large-scale project execution across 12 subsidiary companies and 17+
            digital platforms.
          </p>
          <p className="mt-4 text-[0.9rem] leading-relaxed text-muted-foreground">
            He has personally overseen and delivered projects valued at{" "}
            <strong>USD $21.6 billion</strong> across technology,
            infrastructure, and business sectors. His career spans leadership
            roles at industry giants including THALES, STESA International, Saudi
            Telecom Company (STC), AOTS, Ericsson (India), HCL (India), and
            Electronics &amp; Enterprises (India).
          </p>
          <p className="mt-4 text-[0.9rem] leading-relaxed text-muted-foreground">
            He is also the author of over five books on business leadership,
            technology, and global trade (currently under review), and is the
            founder, partner, and VP of 17 pioneering digital platforms including
            WBG, Site Monitoring, RBRS, eEdu, Vivid Verse Global, and ZARS
            Global.
          </p>

          {/* Credentials Grid */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {credentials.map((cred) => (
              <div
                key={cred.label}
                className="rounded border-l-[3px] border-accent bg-muted px-4 py-3"
              >
                <div className="text-[0.68rem] font-semibold tracking-[2px] text-muted-foreground uppercase">
                  {cred.label}
                </div>
                <div className="mt-1 text-[0.8rem] font-medium leading-relaxed text-primary">
                  {cred.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Position, Ventures, Publications */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          icon={"\u{1F310}"}
          title="Current Positions"
          description="Partner & Groups CEO — NTT Groups. VP — World Business Groups (WBG). Founder — VVG Academy (UK). General Secretary — RGS. VP — World Business Forum (WBF). Joint Secretary — Indian Business Forum (IBF). Founding Member — Foreign Investors Forum (FIF)."
        />
        <FeatureCard
          icon={"\u{1F680}"}
          title="Digital Ventures"
          description="Founder, Partner & VP of 17 digital platforms: WBG Platform · Site Monitoring · RBRS Solutions · eEdu · Vivid Verse Global · ZARS Global · Pixel Prism · EduPreneurX · WBG Mall · Royal Networks · WBG Cloud · INRE Platform · WBG Certificates · WBG Knowledge Bank and more."
        />
        <FeatureCard
          icon={"\u{1F4DA}"}
          title="Publications & Speaking"
          description="Author of 5+ books on business leadership, technology, and global trade (under review). Regular speaker at international business summits, forums, and strategic partnership events. Represents NTT Groups and WBG at global conferences."
        />
      </div>

      <div className="mt-8 text-center">
        <a
          href="https://www.mshakil.info/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="bg-accent px-8 py-3 font-semibold text-primary hover:bg-accent/90">
            Visit Official Profile — mshakil.info &#8599;
          </Button>
        </a>
      </div>
    </SectionWrapper>
  );
}
