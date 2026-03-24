interface RoadmapItem {
  phase: string;
  time: string;
  title: string;
  description: string;
}

interface RoadmapProps {
  items: RoadmapItem[];
}

export function Roadmap({ items }: RoadmapProps) {
  return (
    <div className="flex flex-col gap-0">
      {items.map((item, i) => (
        <div key={item.phase}>
          <div className="grid grid-cols-[80px_1fr] items-start gap-4 py-2 md:grid-cols-[90px_80px_1fr]">
            <div className="rounded bg-primary px-2 py-1 text-center font-heading text-[0.82rem] font-bold text-accent">
              {item.phase}
            </div>
            <div className="hidden text-[0.76rem] italic text-muted-foreground pt-1 md:block">
              {item.time}
            </div>
            <div>
              <strong className="block text-[0.92rem] text-primary">
                {item.title}
              </strong>
              <p className="text-[0.85rem] text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
          {i < items.length - 1 && (
            <div className="ml-[136px] hidden h-4 w-0.5 bg-accent/30 md:block" />
          )}
        </div>
      ))}
    </div>
  );
}
