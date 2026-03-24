import { cn } from "@/lib/utils";

interface LeaderCardProps {
  initials: string;
  name: string;
  title: string;
  credentials?: string[];
  className?: string;
}

export function LeaderCard({
  initials,
  name,
  title,
  credentials = [],
  className,
}: LeaderCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-white p-8",
        className
      )}
    >
      <div className="flex items-start gap-6">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary">
          <span className="font-heading text-2xl font-bold text-white">
            {initials}
          </span>
        </div>
        <div>
          <h3 className="font-heading text-[1.5rem] font-bold text-primary">
            {name}
          </h3>
          <p className="mt-1 text-[0.88rem] text-secondary">{title}</p>
          {credentials.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {credentials.map((cred) => (
                <span
                  key={cred}
                  className="rounded border border-border bg-muted px-2.5 py-0.5 text-[0.72rem] font-medium text-muted-foreground"
                >
                  {cred}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
