import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { CorporateTrainingForm } from "@/components/forms/corporate-training-form";

export default function CorporatePage() {
  return (
    <>
      <HeroSection
        badge="Enterprise Training · Custom Cohorts · Corporate Upskilling"
        title="Corporate Training Agreement"
        subtitle="Arrange custom corporate training programmes for your team — group pricing, flexible scheduling, on-site or online delivery, HRDF-subsidised options available."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <CorporateTrainingForm />
      </SectionWrapper>
    </>
  );
}
