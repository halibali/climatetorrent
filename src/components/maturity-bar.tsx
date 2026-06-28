import { maturityLevels, maturitySummary } from "@/lib/sample-data";

type MaturityBarProps = {
  level: number;
};

export function MaturityBar({ level }: MaturityBarProps) {
  const boundedLevel = Math.max(0, Math.min(10, level));
  const width = `${boundedLevel * 10}%`;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold text-ink">{maturitySummary(boundedLevel)}</span>
        <span className="text-ink/60">{maturityLevels[boundedLevel].description}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-reef via-moss to-sun"
          style={{ width }}
        />
      </div>
    </div>
  );
}
