import { cn } from "@/lib/utils";

interface MentorCardProps {
  initials: string;
  name: string;
  role: string;
  description: string;
  link?: { label: string; href: string };
  avatarGradient?: string;
  className?: string;
}

export function MentorCard({
  initials,
  name,
  role,
  description,
  link,
  avatarGradient,
  className,
}: MentorCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-white p-6 text-center shadow-sm",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto mb-3 flex h-[60px] w-[60px] items-center justify-center rounded-full font-heading text-[1.3rem] font-bold text-accent",
          avatarGradient || "bg-gradient-to-br from-primary to-secondary"
        )}
      >
        {initials}
      </div>
      <div className="font-heading text-[1.1rem] font-bold text-primary">
        {name}
      </div>
      <div className="mt-0.5 mb-2 text-[0.76rem] font-medium text-secondary">
        {role}
      </div>
      <p className="text-[0.82rem] leading-relaxed text-muted-foreground">
        {description}
      </p>
      {link && (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-[0.78rem] font-medium text-secondary hover:underline"
        >
          {link.label}
        </a>
      )}
    </div>
  );
}
