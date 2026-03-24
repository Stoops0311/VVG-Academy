import { HeroSection } from "@/components/sections/hero-section";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { ProductPartnerForm } from "@/components/forms/product-partner-form";

export default function ProductPartnerPage() {
  return (
    <>
      <HeroSection
        badge="IT Partners · Resellers · Distributors · Integrators"
        title="Product Partnership"
        subtitle="Partner with VVG/WBG to distribute, integrate, or resell our 17+ digital platforms — or propose your own product for integration into our ecosystem."
        className="pb-12 pt-16"
      />

      <SectionWrapper>
        <ProductPartnerForm />
      </SectionWrapper>
    </>
  );
}
