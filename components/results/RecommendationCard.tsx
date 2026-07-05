import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Recommendation } from "@/types/analysis";
import { CheckCircle2, Scale } from "lucide-react";

export function RecommendationCard({ rec }: { rec: Recommendation }) {
  return (
    <Card className="border-accent/40">
      <CardHeader
        eyebrow="G · Recommended direction"
        title={rec.headline}
        action={<Badge tone="accent">{rec.kind === "hybrid" ? "Hybrid" : "Single idea"}</Badge>}
      />
      <CardBody className="space-y-4">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-faint">Why this direction</p>
          <ul className="space-y-1.5">
            {rec.reasoning.map((r) => (
              <li key={r} className="flex gap-2 text-sm text-ink/90">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" /> {r}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-faint">Tradeoffs — stated honestly</p>
          <ul className="space-y-1.5">
            {rec.tradeoffs.map((t) => (
              <li key={t} className="flex gap-2 text-sm text-muted">
                <Scale size={15} className="mt-0.5 shrink-0 text-warn" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-raised px-4 py-3">
            <p className="text-xs text-faint">Build first</p>
            <p className="mt-1 text-sm text-ink/90">{rec.buildFirst}</p>
          </div>
          <div className="rounded-lg border border-line bg-raised px-4 py-3">
            <p className="text-xs text-faint">Ignore for MVP</p>
            <p className="mt-1 text-sm text-muted">{rec.ignoreForMvp.join(" · ")}</p>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
