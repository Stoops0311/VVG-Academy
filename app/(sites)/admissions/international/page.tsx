import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { FeatureCard } from "@/components/cards/feature-card";
import { InfoBox } from "@/components/cards/info-box";

const internationalFeatures = [
  {
    icon: "\u{1F310}",
    title: "Online Global Delivery",
    description:
      "All programmes available online. Join from any country, any time zone. Live sessions recorded for playback. LMS available 24/7.",
  },
  {
    icon: "\u{1F1F8}\u{1F1E6}",
    title: "KSA Visa Assistance",
    description:
      "For students relocating to KSA for in-person programmes, VVG Academy guides you through the visa documentation process via our partner institutes.",
  },
  {
    icon: "\u{1F4DC}",
    title: "Credential Recognition",
    description:
      "VVG Academy UK certificates are recognised globally through our WBG, university partnership, and IEEE/PMI accreditation networks.",
  },
];

export default function InternationalPage() {
  return (
    <>
      <HeroSection
        badge="All Nationalities \u00B7 Online Global \u00B7 KSA Support"
        title="International Students"
        subtitle="VVG Academy welcomes students from all countries. Online delivery is available globally. Special support is provided for students relocating to Saudi Arabia."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          {internationalFeatures.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <InfoBox className="text-[0.88rem] leading-relaxed text-muted-foreground">
          Apply through the standard online application form &mdash; select your
          country and preferred delivery mode. Our international admissions team
          handles all special requirements.
        </InfoBox>

        <div className="mt-6 text-center">
          <Link href="/admissions/apply">
            <Button className="bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/90">
              Apply as International Student &rarr;
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
