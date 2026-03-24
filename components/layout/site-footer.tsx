import Link from "next/link";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface SiteFooterProps {
  brandName: string;
  brandSubtitle?: string;
  brandDescription?: string;
  columns: FooterColumn[];
  externalLinks?: FooterLink[];
}

export function SiteFooter({
  brandName,
  brandSubtitle,
  brandDescription,
  columns,
  externalLinks = [],
}: SiteFooterProps) {
  return (
    <footer className="bg-primary text-white/70">
      <div className="gold-stripe" />
      <div className="mx-auto grid max-w-[1300px] gap-8 px-6 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <h3 className="font-heading text-xl font-bold text-white">
            {brandName}
          </h3>
          {brandSubtitle && (
            <p className="mt-1 text-[0.7rem] tracking-[2px] text-white/50 uppercase">
              {brandSubtitle}
            </p>
          )}
          {brandDescription && (
            <p className="mt-3 max-w-xs text-[0.85rem] leading-relaxed text-white/50">
              {brandDescription}
            </p>
          )}
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 text-[0.75rem] font-semibold tracking-[2px] text-white/40 uppercase">
              {col.title}
            </h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[0.85rem] text-white/60 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[0.85rem] text-white/60 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-3 text-[0.75rem] text-white/40 md:flex-row">
          <span>&copy; {new Date().getFullYear()} {brandName}. All rights reserved.</span>
          {externalLinks.length > 0 && (
            <div className="flex items-center gap-4">
              {externalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent/70 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
