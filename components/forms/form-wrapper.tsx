import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface FormWrapperProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function FormWrapper({
  title,
  subtitle,
  children,
  className,
}: FormWrapperProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-white p-8 shadow-sm",
        className
      )}
    >
      {title && (
        <h3 className="font-heading text-[1.4rem] font-bold text-primary">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="mt-1 text-[0.85rem] text-muted-foreground">{subtitle}</p>
      )}
      {(title || subtitle) && <div className="my-5 h-px bg-border" />}
      {children}
    </div>
  );
}
