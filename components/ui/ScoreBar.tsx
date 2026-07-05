import { cn } from "@/lib/utils";

/** Horizontal 1–10 score bar used across score cards and comparisons. */
export function ScoreBar({
  label,
  value,
  invert = false,
}: {
  label: string;
  value: number;
  /** For "risk" style metrics where a high value is bad. */
  invert?: boolean;
}) {
  const good = invert ? value <= 4 : value >= 7;
  const bad = invert ? value >= 7 : value <= 3;
  return (
    <div className="flex items-center gap-3">
      <span className="w-32 shrink-0 text-xs text-muted">{label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-raised">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            good ? "bg-accent" : bad ? "bg-danger" : "bg-warn"
          )}
          style={{ width: `${value * 10}%` }}
        />
      </div>
      <span className="w-8 shrink-0 text-right font-mono text-xs text-ink">{value}</span>
    </div>
  );
}
