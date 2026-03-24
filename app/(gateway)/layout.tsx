import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { gatewayNav } from "@/data/navigation";
import { gatewayFooter } from "@/data/footer-links";

export default function GatewayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader
        siteName="VVG ECOSYSTEM"
        subtitle="Powered by VividVerse Global"
        navLinks={gatewayNav}
      />
      <main className="pt-[58px]">{children}</main>
      <SiteFooter
        brandName={gatewayFooter.brandName}
        brandSubtitle={gatewayFooter.brandSubtitle}
        brandDescription={gatewayFooter.brandDescription}
        columns={gatewayFooter.columns}
        externalLinks={gatewayFooter.externalLinks}
      />
    </>
  );
}
