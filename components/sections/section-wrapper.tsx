import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionWrapperProps {
  variant?: "default" | "light" | "navy" | "teal";
  tag?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionWrapper({
  variant = "default",
  tag,
  title,
  subtitle,
  children,
  className,
  id,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "px-6 py-16",
        variant === "default" && "bg-background",
        variant === "light" && "bg-muted",
        variant === "navy" && "bg-primary text-white",
        variant === "teal" && "bg-secondary text-white",
        className
      )}
    >
      <div className="mx-auto max-w-[1300px]">
        {tag && (
          <p
            className={cn(
              "mb-2 text-[0.7rem] font-semibold tracking-[3px] uppercase",
              variant === "navy" || variant === "teal"
                ? "text-accent"
                : "text-secondary"
            )}
          >
            {tag}
          </p>
        )}
        {title && (
          <h2
            className={cn(
              "font-heading text-[2.2rem] font-bold leading-tight",
              variant === "navy" || variant === "teal"
                ? "text-white"
                : "text-primary"
            )}
          >
            {title}
          </h2>
        )}
        {subtitle && (
          <p
            className={cn(
              "mt-3 max-w-2xl text-[0.95rem] leading-relaxed",
              variant === "navy" || variant === "teal"
                ? "text-white/60"
                : "text-muted-foreground"
            )}
          >
            {subtitle}
          </p>
        )}
        <div className={cn((tag || title || subtitle) && "mt-10")}>
          {children}
        </div>
      </div>
    </section>
  );
}
