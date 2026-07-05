import { Badge } from "@/components/ui/Badge";
import { Card, CardBody } from "@/components/ui/Card";
import type { ProjectIdea } from "@/types/analysis";
import { Minus, Plus, User } from "lucide-react";

export function IdeaCard({ idea, rank }: { idea: ProjectIdea; rank: number }) {
  return (
    <Card className={rank === 1 ? "border-accent/40" : undefined}>
      <CardBody>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-[15px] font-semibold">{idea.name}</h3>
              {rank === 1 && <Badge tone="accent">Top scored</Badge>}
            </div>
            {idea.mainSupporter && (
              <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                <User size={12} /> Main supporter: {idea.mainSupporter}
              </p>
            )}
          </div>
          <span className="shrink-0 rounded-lg border border-line bg-raised px-2.5 py-1 font-mono text-sm font-semibold text-accent">
            {idea.totalScore}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{idea.description}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <ul className="space-y-1.5">
            {idea.strengths.map((s) => (
              <li key={s} className="flex gap-2 text-sm text-ink/90">
                <Plus size={14} className="mt-0.5 shrink-0 text-accent" /> {s}
              </li>
            ))}
          </ul>
          <ul className="space-y-1.5">
            {idea.weaknesses.map((w) => (
              <li key={w} className="flex gap-2 text-sm text-ink/90">
                <Minus size={14} className="mt-0.5 shrink-0 text-danger" /> {w}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 rounded-lg bg-raised px-3 py-2 text-xs text-muted">
          <span className="font-medium text-ink/80">Best use case:</span> {idea.bestUseCase}
        </p>
      </CardBody>
    </Card>
  );
}
