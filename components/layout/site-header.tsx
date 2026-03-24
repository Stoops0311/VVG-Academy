"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavLink {
  label: string;
  href: string;
}

interface SiteHeaderProps {
  siteName: string;
  subtitle?: string;
  navLinks: NavLink[];
  ctaText?: string;
  ctaHref?: string;
}

export function SiteHeader({
  siteName,
  subtitle,
  navLinks,
  ctaText,
  ctaHref,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b-2 border-accent bg-primary/[.97] backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2.5">
        <Link href={navLinks[0]?.href || "/"} className="flex flex-col">
          <span className="font-heading text-lg font-bold tracking-wide text-white">
            {siteName}
          </span>
          {subtitle && (
            <span className="text-[0.65rem] tracking-[2px] text-white/60 uppercase">
              {subtitle}
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded px-3 py-1.5 text-[0.82rem] font-medium tracking-wide text-white/80 transition-colors hover:text-accent",
                pathname === link.href && "text-accent"
              )}
            >
              {link.label}
            </Link>
          ))}
          {ctaText && ctaHref && (
            <Link href={ctaHref}>
              <Button
                size="sm"
                className="ml-2 bg-accent text-primary font-semibold tracking-wider uppercase hover:bg-accent/90"
              >
                {ctaText}
              </Button>
            </Link>
          )}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-white">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-primary border-accent/30 w-72">
            <nav className="mt-8 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded px-4 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-accent",
                    pathname === link.href && "text-accent bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {ctaText && ctaHref && (
                <Link href={ctaHref} onClick={() => setOpen(false)} className="mt-4">
                  <Button className="w-full bg-accent text-primary font-semibold uppercase">
                    {ctaText}
                  </Button>
                </Link>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
