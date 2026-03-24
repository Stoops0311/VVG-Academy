import { SiteHeader } from "@/components/layout/site-header";
import { BackBar } from "@/components/layout/back-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { academyNav, externalLinks } from "@/data/navigation";
import { academyFooter } from "@/data/footer-links";

export default function AcademyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader
        siteName="VVG ACADEMY"
        subtitle="A Division of VividVerse Global"
        navLinks={academyNav}
        ctaText="Apply Now"
        ctaHref="/academy/admissions"
      />
      <BackBar currentSite="VVG Academy" externalLinks={externalLinks} />
      <main className="pt-[97px]">{children}</main>
      <SiteFooter
        brandName={academyFooter.brandName}
        brandSubtitle={academyFooter.brandSubtitle}
        brandDescription={academyFooter.brandDescription}
        columns={academyFooter.columns}
        externalLinks={academyFooter.externalLinks}
      />
    </>
  );
}
