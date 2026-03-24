interface Stat {
  value: string;
  label: string;
}

interface StatGridProps {
  stats: Stat[];
}

export function StatGrid({ stats }: StatGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border border-white/10 bg-white/5 p-5 text-center"
        >
          <div className="font-heading text-2xl font-bold text-accent">
            {stat.value}
          </div>
          <div className="mt-1 text-[0.78rem] text-white/50">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
