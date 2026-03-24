"use client";

import Link from "next/link";

interface ExternalLink {
  label: string;
  href: string;
}

interface BackBarProps {
  currentSite: string;
  externalLinks?: ExternalLink[];
}

export function BackBar({ currentSite, externalLinks = [] }: BackBarProps) {
  return (
    <div className="fixed top-[58px] left-0 right-0 z-40 border-b border-white/10 bg-primary px-6 py-1.5">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between text-[0.72rem]">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-white/60 transition-colors hover:text-accent"
          >
            &larr; All Sites Gateway
          </Link>
          <span className="text-white/30">|</span>
          <span className="font-medium tracking-wide text-white/80">
            {currentSite}
          </span>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          {externalLinks.map((link, i) => (
            <span key={link.href} className="flex items-center gap-3">
              {i > 0 && <span className="text-white/30">|</span>}
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
