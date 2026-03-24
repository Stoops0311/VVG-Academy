import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { CollegeAffiliationForm } from "@/components/forms/college-affiliation-form";

export default function CollegeAffiliationPage() {
  return (
    <>
      <HeroSection
        badge="Certification Partners · Affiliate Colleges"
        title="College Affiliation"
        subtitle="Become a VVG Academy Affiliated Institution — deliver UK-accredited programmes to your students and earn the VVG Certification Label."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <CollegeAffiliationForm />
      </SectionWrapper>
    </>
  );
}
