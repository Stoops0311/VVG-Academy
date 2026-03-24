import Link from "next/link";
import { cn } from "@/lib/utils";

interface GatewayCardProps {
  number: string;
  icon: string;
  title: string;
  subtitle: string;
  pages?: string[];
  href: string;
  colorClass?: string;
}

export function GatewayCard({
  number,
  icon,
  title,
  subtitle,
  pages = [],
  href,
  colorClass,
}: GatewayCardProps) {
  return (
    <Link href={href}>
      <div
        className={cn(
          "group relative cursor-pointer overflow-hidden rounded-xl p-7 transition-all hover:-translate-y-1 hover:shadow-xl",
          colorClass || "bg-primary"
        )}
      >
        <span className="absolute top-3 right-4 font-heading text-[2.5rem] font-bold text-white/10">
          {number}
        </span>
        <div className="mb-3 text-[2rem]">{icon}</div>
        <h3 className="font-heading text-[1.25rem] font-bold text-white">
          {title}
        </h3>
        <p className="mt-1 text-[0.82rem] text-white/60">{subtitle}</p>
        {pages.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {pages.map((page) => (
              <span
                key={page}
                className="rounded bg-white/15 px-2 py-0.5 text-[0.68rem] text-white/70"
              >
                {page}
              </span>
            ))}
          </div>
        )}
        <div className="mt-4 text-right text-lg text-white/40 transition-colors group-hover:text-accent">
          &rarr;
        </div>
      </div>
    </Link>
  );
}
