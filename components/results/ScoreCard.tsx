import { Card, CardBody } from "@/components/ui/Card";
import { ScoreBar } from "@/components/ui/ScoreBar";
import type { ProjectIdea } from "@/types/analysis";

export function ScoreCard({ idea }: { idea: ProjectIdea }) {
  const s = idea.score;
  return (
    <Card>
      <CardBody>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-sm font-semibold">{idea.name}</h3>
          <span className="font-mono text-sm font-semibold text-accent">{idea.totalScore}/10</span>
        </div>
        <div className="space-y-2">
          <ScoreBar label="Feasibility" value={s.feasibility} />
          <ScoreBar label="Wow factor" value={s.wowFactor} />
          <ScoreBar label="MVP speed" value={s.mvpSpeed} />
          <ScoreBar label="Technical risk" value={s.technicalRisk} invert />
          <ScoreBar label="Presentation" value={s.presentationValue} />
          <ScoreBar label="Long-term" value={s.longTermPotential} />
          <ScoreBar label="Monetization" value={s.monetizationPotential} />
          <ScoreBar label="Team fit" value={s.teamFit} />
        </div>
      </CardBody>
    </Card>
  );
}
