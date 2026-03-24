import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";

const credentials = [
  { label: "Education", value: "M.Tech CS&E" },
  { label: "Business", value: "MBA" },
  { label: "Certification", value: "PMP" },
  { label: "Security", value: "CPTE" },
  { label: "Membership", value: "IEEE (USA)" },
  { label: "Projects", value: "$21.6B Delivered" },
  { label: "Experience", value: "30+ Years" },
];

const offices = [
  {
    icon: "📍",
    title: "UK Headquarters",
    description:
      "Office 7253, 182–184 High Street North, East Ham, London E6 2JA\nUK Phone: +44 7481 350132",
  },
  {
    icon: "🇮🇳",
    title: "India Office",
    description:
      "408 Tower B DLF, Jasola, New Delhi\nIndia Phone: +91 92057 40502",
  },
  {
    icon: "🇸🇦",
    title: "Saudi Arabia",
    description:
      "Riyadh operations for Vision 2030 initiatives. VVG Academy KSA expansion and WBG MISA Society operations.",
  },
];

export default function NttPage() {
  return (
    <SectionWrapper tag="Parent Company" title="NTT Groups" className="pt-8">
      {/* Leader Card */}
      <div className="mb-10 grid gap-8 rounded-xl border border-border bg-white p-8 shadow-sm md:grid-cols-[180px_1fr]">
        <div className="flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
          <span className="font-heading text-[3.5rem] font-bold text-accent">
            MS
          </span>
        </div>
        <div>
          <h3 className="font-heading text-[1.9rem] font-bold text-primary">
            Eng. Mohammad Shakil
          </h3>
          <p className="mt-1 text-[0.82rem] font-medium leading-relaxed text-secondary">
            Partner &amp; Groups CEO, NTT Groups &nbsp;&middot;&nbsp; VP, World
            Business Groups (WBG) &nbsp;&middot;&nbsp; Founder, VVG Academy (UK)
          </p>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-2">
            {credentials.map((cred) => (
              <span
                key={cred.value}
                className="rounded-full border border-border bg-muted px-3 py-0.5 text-[0.73rem] text-muted-foreground"
              >
                {cred.value}
              </span>
            ))}
          </div>

          {/* Bio */}
          <p className="mt-4 text-[0.88rem] leading-[1.75] text-muted-foreground">
            NTT Groups is led by Eng. Mohammad Shakil — a global business leader
            whose career spans THALES, STESA International, Saudi Telecom Company
            (STC), AOTS, Ericsson India, and HCL India. He has overseen and
            delivered projects valued at USD $21.6 billion and is the
            founder/partner/VP of 17 pioneering digital platforms. He serves as
            General Secretary of RGS, VP of WBF, Joint Secretary of IBF, and
            Founding Member of FIF. Author of 5+ books on business and technology
            leadership.
          </p>

          <a
            href="https://www.mshakil.info/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="mt-4 bg-accent px-6 py-2.5 font-semibold text-primary hover:bg-accent/90">
              Official Profile ↗
            </Button>
          </a>
        </div>
      </div>

      {/* Office Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {offices.map((office) => (
          <FeatureCard
            key={office.title}
            icon={office.icon}
            title={office.title}
            description={office.description}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
