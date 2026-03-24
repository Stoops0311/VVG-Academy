import { SiteHeader } from "@/components/layout/site-header";
import { BackBar } from "@/components/layout/back-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { admissionsNav, externalLinks } from "@/data/navigation";
import { admissionsFooter } from "@/data/footer-links";

export default function AdmissionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader
        siteName="ADMISSIONS PORTAL"
        subtitle="VVG Academy"
        navLinks={admissionsNav}
        ctaText="Apply Now"
        ctaHref="/admissions/apply"
      />
      <BackBar currentSite="Admissions Portal" externalLinks={externalLinks} />
      <main className="pt-[97px]">{children}</main>
      <SiteFooter
        brandName={admissionsFooter.brandName}
        brandSubtitle={admissionsFooter.brandSubtitle}
        brandDescription={admissionsFooter.brandDescription}
        columns={admissionsFooter.columns}
        externalLinks={admissionsFooter.externalLinks}
      />
    </>
  );
}
