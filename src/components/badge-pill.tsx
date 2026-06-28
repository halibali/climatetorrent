import { cn } from "@/lib/utils";

type BadgePillProps = {
  children: React.ReactNode;
  tone?: "moss" | "sun" | "clay" | "reef" | "neutral";
};

const tones = {
  moss: "border-moss/20 bg-moss/10 text-moss",
  sun: "border-sun/40 bg-sun/20 text-ink",
  clay: "border-clay/30 bg-clay/10 text-clay",
  reef: "border-reef/20 bg-reef/10 text-reef",
  neutral: "border-ink/10 bg-white text-ink/75"
};

export function BadgePill({ children, tone = "neutral" }: BadgePillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}
