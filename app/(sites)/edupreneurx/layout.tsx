import { SiteHeader } from "@/components/layout/site-header";
import { BackBar } from "@/components/layout/back-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { edupreneurxNav, externalLinks } from "@/data/navigation";
import { edupreneurxFooter } from "@/data/footer-links";

export default function EduPreneurXLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader
        siteName="EDUPRENEURX"
        subtitle="The CEO Institute"
        navLinks={edupreneurxNav}
        ctaText="Apply Now"
        ctaHref="/edupreneurx/apply"
      />
      <BackBar currentSite="EduPreneurX — CEO Institute" externalLinks={externalLinks} />
      <main className="pt-[97px]">{children}</main>
      <SiteFooter
        brandName={edupreneurxFooter.brandName}
        brandSubtitle={edupreneurxFooter.brandSubtitle}
        brandDescription={edupreneurxFooter.brandDescription}
        columns={edupreneurxFooter.columns}
        externalLinks={edupreneurxFooter.externalLinks}
      />
    </>
  );
}
