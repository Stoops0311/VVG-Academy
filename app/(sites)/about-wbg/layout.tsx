import { SiteHeader } from "@/components/layout/site-header";
import { BackBar } from "@/components/layout/back-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { aboutWbgNav, externalLinks } from "@/data/navigation";
import { aboutWbgFooter } from "@/data/footer-links";

export default function AboutWbgLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader
        siteName="WBG CORPORATE"
        subtitle="World Business Groups"
        navLinks={aboutWbgNav}
        ctaText="Contact"
        ctaHref="/about-wbg/contact"
      />
      <BackBar
        currentSite="World Business Groups — Corporate"
        externalLinks={externalLinks}
      />
      <main className="pt-[97px]">{children}</main>
      <SiteFooter
        brandName={aboutWbgFooter.brandName}
        brandSubtitle={aboutWbgFooter.brandSubtitle}
        brandDescription={aboutWbgFooter.brandDescription}
        columns={aboutWbgFooter.columns}
        externalLinks={aboutWbgFooter.externalLinks}
      />
    </>
  );
}
