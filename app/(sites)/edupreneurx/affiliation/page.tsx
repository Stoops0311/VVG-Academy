import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";

export const metadata = {
  title: "Institutional Affiliation — EduPreneurX",
  description:
    "Enable your college, university, or training institute to deliver EduPreneurX CEO programmes under our quality framework.",
};

const benefits = [
  {
    icon: "📜",
    title: "EduPreneurX Label",
    description:
      "Your institution receives formal EduPreneurX affiliation, allowing you to award EduPreneurX certificates to your students — globally recognised, UK-backed.",
  },
  {
    icon: "📚",
    title: "Full Curriculum Pack",
    description:
      "Complete instructor guides, student workbooks, assessment rubrics, LMS materials, and quality assurance templates — all developed and maintained by VVG Academy.",
  },
  {
    icon: "🎓",
    title: "Faculty Training",
    description:
      "All affiliated institution instructors complete a mandatory EduPreneurX Faculty Certification Programme before delivering the CEO pathway to students.",
  },
  {
    icon: "💰",
    title: "Revenue Sharing",
    description:
      "Affiliated institutions retain a defined share of programme fees. Specific revenue allocation is agreed in the Affiliation Agreement based on institution type and volume.",
  },
  {
    icon: "🌐",
    title: "WBG Network Exposure",
    description:
      "Your students gain access to WBG's 2000+ member global network, startup community, investor introductions, and corporate partnership opportunities.",
  },
  {
    icon: "📊",
    title: "Annual Quality Review",
    description:
      "EduPreneurX conducts annual quality reviews of all affiliated institutions — providing improvement recommendations and maintaining global programme standards.",
  },
];

export default function AffiliationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d0800,#1a0f02,#2a1705)] px-6 pb-10 pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(201,153,42,0.15),transparent_65%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[linear-gradient(90deg,#0d0800,var(--accent),#0E7C7B)]" />
        <div className="relative mx-auto max-w-[1300px]">
          <span className="mb-4 inline-block rounded border border-accent bg-accent/20 px-4 py-1 text-[0.68rem] font-semibold tracking-[3px] text-accent uppercase">
            Institutional Affiliation
          </span>
          <h1 className="font-heading text-[2.2rem] font-bold leading-[1.1] text-white lg:text-[2.6rem]">
            Accredit Your <span className="text-accent">Institution</span>
          </h1>
          <p className="mt-3 max-w-[580px] text-[1.05rem] leading-relaxed text-[#C8A860]">
            Enable your college, university, or training institute to deliver
            EduPreneurX CEO programmes under our quality framework — enhancing
            your offering with the world&apos;s only entrepreneur accreditation.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <SectionWrapper>
        <div className="mb-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <FeatureCard
              key={b.title}
              icon={b.icon}
              title={b.title}
              description={b.description}
            />
          ))}
        </div>
        <div className="text-center">
          <Link href="/partnership">
            <Button className="bg-accent px-10 py-4 text-[1rem] font-semibold text-primary hover:bg-accent/90">
              Apply for Institutional Affiliation →
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
