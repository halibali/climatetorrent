type Stat = {
  label: string;
  value: string;
};

type StatStripProps = {
  stats: Stat[];
};

export function StatStrip({ stats }: StatStripProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border border-ink/10 bg-white px-4 py-3 shadow-sm"
        >
          <div className="text-2xl font-bold text-ink">{stat.value}</div>
          <div className="text-sm text-ink/60">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
