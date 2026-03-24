import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { InfoBox } from "@/components/cards/info-box";

export default function AboutPage() {
  return (
    <>
      <HeroSection
        badge="Est. UK · Visionary Value Generation Academy"
        title="About VVG Academy"
        subtitle="A UK-registered institution empowering the next generation of professionals, entrepreneurs, and institutional leaders through globally accredited education."
        className="pb-14 pt-20"
      />

      {/* Vision & Mission */}
      <SectionWrapper>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg bg-primary p-8">
            <span className="mb-2 block text-[0.67rem] font-semibold tracking-[3px] text-accent uppercase">
              Our Vision
            </span>
            <h3 className="font-heading text-[1.4rem] font-bold text-white">
              The World&apos;s Leading CEO &amp; Entrepreneur Institute
            </h3>
            <p className="mt-3 text-[0.88rem] leading-relaxed text-white/80">
              To become the most trusted global accreditation body for
              entrepreneurs — certifying the journey from student to startup
              founder to CEO — creating visionary leaders who transform
              businesses and societies.
            </p>
          </div>
          <div className="rounded-lg bg-secondary p-8">
            <span className="mb-2 block text-[0.67rem] font-semibold tracking-[3px] text-white/70 uppercase">
              Our Mission
            </span>
            <h3 className="font-heading text-[1.4rem] font-bold text-white">
              Transform Education. Enable Entrepreneurship.
            </h3>
            <p className="mt-3 text-[0.88rem] leading-relaxed text-white/80">
              Deliver globally accredited training, forge strategic university
              partnerships, advance entrepreneurship through EduPreneurX, and
              train the next generation on WBG&apos;s 17+ real-world digital
              platforms.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Dual Brand Identity */}
      <SectionWrapper
        variant="light"
        tag="Dual Brand Identity"
        title="VVG — Two Names, One Vision"
        subtitle="VVG operates under two brand identities serving different markets — both delivering the same UK-accredited quality and global curriculum."
      >
        <div className="grid gap-8 md:grid-cols-2">
          {/* Proposal A */}
          <div className="overflow-hidden rounded-xl shadow-lg">
            <div className="bg-secondary px-7 py-5">
              <span className="block text-[0.68rem] tracking-[2px] text-white/70 uppercase">
                UK Corporate Brand
              </span>
              <h3 className="font-heading text-[1.35rem] font-bold text-white">
                VVG — Vivid Verse Global
              </h3>
            </div>
            <div className="border border-t-0 border-border bg-white px-7 py-6">
              <ul className="flex flex-col gap-2">
                {[
                  "Primary UK technology and IT company identity since establishment",
                  "Parent company of VVG Academy — owns all 17+ digital platforms",
                  "UK-registered legal entity (UK Company Reg. 14946903)",
                  "Product portfolio: WBG, RBRS, eEdu, ZARS, Pixel Prism, Site Monitoring",
                  "Global technology product development and IP ownership",
                  "International university partnership agreements",
                ].map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 text-[0.88rem] leading-relaxed text-muted-foreground"
                  >
                    <span className="absolute left-0 font-bold text-secondary">
                      &#10003;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://www.vividverseglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[0.82rem] font-semibold text-secondary"
              >
                vividverseglobal.com &#8599;
              </a>
            </div>
          </div>

          {/* Proposal B */}
          <div className="overflow-hidden rounded-xl shadow-lg">
            <div className="border-b-[3px] border-accent bg-primary px-7 py-5">
              <span className="block text-[0.68rem] tracking-[2px] text-white/70 uppercase">
                KSA &amp; Middle East Brand
              </span>
              <h3 className="font-heading text-[1.35rem] font-bold text-white">
                VVG — Visionary Value Generation
              </h3>
            </div>
            <div className="border border-t-0 border-border bg-white px-7 py-6">
              <ul className="flex flex-col gap-2">
                {[
                  "Used across Saudi Arabia, GCC, and Middle East markets",
                  'Resonates powerfully with Vision 2030 — "visionary" and "value generation"',
                  "Same UK curriculum, same platform, same accreditation standard",
                  "UK-accredited credentials recognised globally including KSA",
                  "NISA/MISA compliant operations pathway for Saudi Arabia",
                  "Saudization mandate alignment — locally delivered, globally recognised",
                ].map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 text-[0.88rem] leading-relaxed text-muted-foreground"
                  >
                    <span className="absolute left-0 font-bold text-secondary">
                      &#10003;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Legal Structure */}
      <SectionWrapper
        tag="Legal Structure"
        title="Corporate & Governance Framework"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={"\u{1F3DB}\u{FE0F}"}
            title="UK Legal Entity"
            description="World Businesses Groups Limited — UK Company Registration: 14946903. Established: 2011. Office: 182–184 High Street North, East Ham, London E6 2JA. Status: Private Limited Company."
          />
          <FeatureCard
            icon={"\u{1F4CA}"}
            title="WBG Divisions"
            description="33+ active business divisions across education, investment, e-commerce, professional services, technology, and elite networks. Serving 2000+ global members across 65+ countries."
          />
          <FeatureCard
            icon={"\u{1F310}"}
            title="Global Presence"
            description="UK HQ · India Office (New Delhi DLF) · Saudi Arabia (Riyadh, Vision 2030) · Poland · Canada. Banking infrastructure in UK and USA for global transactions."
          />
        </div>
        <InfoBox className="mt-8">
          <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
            <strong>Accreditation Note:</strong> VVG Academy is in the process of
            establishing formal university affiliation agreements with UK,
            European, American, and Australian universities for
            dual-certification and academic credit recognition. Current
            accreditation is provided under the VVG Academy UK framework, with
            university partnerships supplementing this for specific programmes.
          </p>
        </InfoBox>
      </SectionWrapper>
    </>
  );
}
