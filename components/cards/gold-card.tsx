import { cn } from "@/lib/utils";

interface GoldCardProps {
  number?: string;
  title: string;
  description: string;
  className?: string;
}

export function GoldCard({
  number,
  title,
  description,
  className,
}: GoldCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-accent/25 bg-accent/8 p-6 transition-all hover:border-accent hover:bg-accent/14",
        className
      )}
    >
      {number && (
        <div className="font-heading text-[2.5rem] font-bold leading-none text-accent/40">
          {number}
        </div>
      )}
      <h3 className="mt-1 font-heading text-[1.2rem] font-bold text-accent">
        {title}
      </h3>
      <p className="mt-2 text-[0.86rem] leading-relaxed text-[#C8A860]">
        {description}
      </p>
    </div>
  );
}
