import { cn } from "@/lib/utils";

interface JourneyStepProps {
  stage: string;
  letter: string;
  title: string;
  description: string;
  highlight?: boolean;
  className?: string;
}

export function JourneyStep({
  stage,
  letter,
  title,
  description,
  highlight = false,
  className,
}: JourneyStepProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border bg-white p-7 text-center shadow-sm",
        highlight
          ? "border-accent bg-gold-light"
          : "border-border",
        className
      )}
    >
      <div className={cn(
        "absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold tracking-wide",
        highlight
          ? "bg-primary text-white"
          : "bg-accent text-primary"
      )}>
        {stage}
      </div>
      <div
        className={cn(
          "mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full font-heading text-[1.5rem] font-bold",
          highlight
            ? "bg-gradient-to-br from-accent to-[#8B6914] text-primary"
            : "bg-gradient-to-br from-primary to-secondary text-accent"
        )}
      >
        {letter}
      </div>
      <h3 className="font-heading text-[1.15rem] font-bold text-primary">
        {title}
      </h3>
      <p className="mt-1 text-[0.82rem] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
