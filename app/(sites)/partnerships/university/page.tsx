import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { UniversityForm } from "@/components/forms/university-form";

export default function UniversityPage() {
  return (
    <>
      <HeroSection
        badge="Academic Partnerships · Dual Certification · Exchange"
        title="University Partnership"
        subtitle="Academic collaboration for dual-certification pathways, curriculum co-development, credit recognition, and student exchange programmes."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <UniversityForm />
      </SectionWrapper>
    </>
  );
}
