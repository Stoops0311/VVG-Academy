import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface InfoBoxProps {
  variant?: "gold" | "teal" | "navy";
  children: ReactNode;
  className?: string;
}

export function InfoBox({ variant = "gold", children, className }: InfoBoxProps) {
  return (
    <div
      className={cn(
        "rounded-lg border-l-4 p-5",
        variant === "gold" && "border-accent bg-gold-light",
        variant === "teal" && "border-secondary bg-[#e8f5f5]",
        variant === "navy" && "border-primary bg-navy-light",
        className
      )}
    >
      {children}
    </div>
  );
}
