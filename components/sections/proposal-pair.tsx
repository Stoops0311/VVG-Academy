import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

interface ProposalSide {
  tag: string;
  title: string;
  items: string[];
  variant: "teal" | "navy";
}

interface ProposalPairProps {
  left: ProposalSide;
  right: ProposalSide;
}

export function ProposalPair({ left, right }: ProposalPairProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <ProposalCard side={left} />
      <ProposalCard side={right} />
    </div>
  );
}

function ProposalCard({ side }: { side: ProposalSide }) {
  return (
    <div className="overflow-hidden rounded-xl shadow-lg">
      <div
        className={cn(
          "px-6 py-5",
          side.variant === "teal" && "bg-secondary",
          side.variant === "navy" && "border-b-[3px] border-accent bg-primary"
        )}
      >
        <span className="block text-[0.68rem] font-normal tracking-[2px] uppercase text-white/70">
          {side.tag}
        </span>
        <h3 className="font-heading text-xl font-bold text-white">
          {side.title}
        </h3>
      </div>
      <div className="border border-t-0 border-border bg-white p-6">
        <ul className="flex flex-col gap-2">
          {side.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-[0.88rem] leading-relaxed text-muted-foreground"
            >
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
