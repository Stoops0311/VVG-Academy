import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface Stat {
  value: string;
  label: string;
}

interface HeroSectionProps {
  badge?: string;
  title: string;
  accentText?: string;
  titleSuffix?: string;
  subtitle?: string;
  children?: ReactNode;
  stats?: Stat[];
  variant?: "default" | "edu-dark";
  className?: string;
}

export function HeroSection({
  badge,
  title,
  accentText,
  titleSuffix,
  subtitle,
  children,
  stats,
  variant = "default",
  className,
}: HeroSectionProps) {
  return (
    <section
      className={cn(
        "relative px-6 pb-16 pt-24",
        variant === "default" &&
          "bg-primary bg-[radial-gradient(ellipse_at_60%_0%,rgba(14,124,123,0.18)_0%,transparent_70%)]",
        variant === "edu-dark" &&
          "bg-[#1a1208] bg-[radial-gradient(ellipse_at_60%_0%,rgba(201,153,42,0.15)_0%,transparent_70%)]",
        className
      )}
    >
      <div className="mx-auto grid max-w-[1300px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-fade-up">
          {badge && (
            <span className="mb-4 inline-block rounded border border-accent/40 px-3 py-1 text-[0.7rem] font-semibold tracking-[3px] text-accent uppercase">
              {badge}
            </span>
          )}
          <h1 className="font-heading text-[2.7rem] font-bold leading-[1.1] text-white lg:text-[3.2rem]">
            {title}
            {accentText && <span className="text-accent"> {accentText}</span>}
            {titleSuffix}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/60">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
        {stats && stats.length > 0 && (
          <div className="animate-fade-up delay-2 grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-white/5 p-5 text-center"
              >
                <div className="font-heading text-2xl font-bold text-accent">
                  {stat.value}
                </div>
                <div className="mt-1 text-[0.78rem] text-white/50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
