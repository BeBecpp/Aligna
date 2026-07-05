import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { Conflict } from "@/types/analysis";
import { GitPullRequestArrow } from "lucide-react";

const TYPE_LABEL: Record<Conflict["type"], string> = {
  vision: "Vision",
  scope: "Scope",
  feasibility: "Feasibility",
  deadline: "Time / deadline",
  "wow-factor": "Design / wow factor",
};

const SEVERITY_TONE = { low: "neutral", medium: "warn", high: "danger" } as const;

export function ConflictMap({ conflicts }: { conflicts: Conflict[] }) {
  return (
    <Card>
      <CardHeader eyebrow="D · Conflict map" title="Where the team disagrees" />
      <CardBody className="space-y-3">
        {conflicts.map((c) => (
          <div key={c.title} className="rounded-lg border border-line bg-raised px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <GitPullRequestArrow size={14} className="text-muted" />
              <h4 className="text-sm font-semibold">{c.title}</h4>
              <Badge>{TYPE_LABEL[c.type]}</Badge>
              <Badge tone={SEVERITY_TONE[c.severity]}>{c.severity}</Badge>
            </div>
            <p className="mt-1.5 text-sm text-muted">{c.description}</p>
            {c.between.length > 0 && (
              <p className="mt-1 text-xs text-faint">Between: {c.between.join(" ↔ ")}</p>
            )}
            <p className="mt-2 text-sm text-ink/90">
              <span className="font-medium text-accent">Resolve:</span> {c.resolution}
            </p>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}
