import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg",
        className
      )}
    >
      <div className="mb-3 text-[1.7rem]">{icon}</div>
      <h3 className="font-heading text-[1.2rem] font-semibold text-primary">
        {title}
      </h3>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
