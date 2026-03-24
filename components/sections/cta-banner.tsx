import Link from "next/link";
import { Button } from "@/components/ui/button";

interface CtaBannerProps {
  tag?: string;
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  tag,
  title,
  subtitle,
  buttonText,
  buttonHref,
  secondaryText,
  secondaryHref,
}: CtaBannerProps) {
  return (
    <section className="bg-gradient-to-br from-primary to-secondary px-6 py-16 text-center">
      <div className="mx-auto max-w-2xl">
        {tag && (
          <p className="mb-2 text-[0.7rem] font-semibold tracking-[3px] text-accent uppercase">
            {tag}
          </p>
        )}
        <h2 className="font-heading text-[2.2rem] font-bold text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-[0.95rem] text-white/60">{subtitle}</p>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href={buttonHref}>
            <Button className="bg-accent px-8 py-3 font-semibold tracking-wider text-primary uppercase hover:bg-accent/90">
              {buttonText}
            </Button>
          </Link>
          {secondaryText && secondaryHref && (
            <Link href={secondaryHref}>
              <Button
                variant="outline"
                className="border-white/30 px-8 py-3 tracking-wider text-white uppercase hover:bg-white/10"
              >
                {secondaryText}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
