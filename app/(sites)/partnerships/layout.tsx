import { SiteHeader } from "@/components/layout/site-header";
import { BackBar } from "@/components/layout/back-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { partnershipsNav, externalLinks } from "@/data/navigation";
import { partnershipsFooter } from "@/data/footer-links";

export default function PartnershipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader
        siteName="PARTNERSHIP PORTAL"
        subtitle="VVG Academy"
        navLinks={partnershipsNav}
        ctaText="Propose"
        ctaHref="/partnerships/proposal-a"
      />
      <BackBar currentSite="Partnership Portal" externalLinks={externalLinks} />
      <main className="pt-[97px]">{children}</main>
      <SiteFooter
        brandName={partnershipsFooter.brandName}
        brandSubtitle={partnershipsFooter.brandSubtitle}
        brandDescription={partnershipsFooter.brandDescription}
        columns={partnershipsFooter.columns}
        externalLinks={partnershipsFooter.externalLinks}
      />
    </>
  );
}
