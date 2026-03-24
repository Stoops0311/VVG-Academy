import { cn } from "@/lib/utils";

interface DarkCardProps {
  icon: string;
  title: string;
  description: string;
  className?: string;
}

export function DarkCard({
  icon,
  title,
  description,
  className,
}: DarkCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-white/10 bg-white/8 p-6 transition-all hover:-translate-y-1",
        className
      )}
    >
      <div className="mb-3 text-[1.7rem]">{icon}</div>
      <h3 className="font-heading text-[1.2rem] font-semibold text-white">
        {title}
      </h3>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-white/60">
        {description}
      </p>
    </div>
  );
}
