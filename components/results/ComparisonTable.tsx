import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { ProjectIdea } from "@/types/analysis";

const ROWS: Array<{ key: keyof ProjectIdea["score"]; label: string; invert?: boolean }> = [
  { key: "feasibility", label: "Feasibility" },
  { key: "wowFactor", label: "Wow factor" },
  { key: "mvpSpeed", label: "MVP speed" },
  { key: "technicalRisk", label: "Technical risk", invert: true },
  { key: "presentationValue", label: "Presentation value" },
  { key: "longTermPotential", label: "Long-term potential" },
  { key: "monetizationPotential", label: "Monetization" },
  { key: "teamFit", label: "Team fit" },
];

export function ComparisonTable({ ideas }: { ideas: ProjectIdea[] }) {
  return (
    <Card>
      <CardHeader
        eyebrow="E · Comparison"
        title="Idea comparison"
        description="Green = strong. For technical risk, lower is better."
      />
      <CardBody className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="py-2 pr-4 text-xs font-medium text-faint">Criterion</th>
              {ideas.map((i) => (
                <th key={i.id} className="px-3 py-2 text-xs font-semibold text-ink">{i.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.key} className="border-b border-line/60">
                <td className="py-2 pr-4 text-muted">{row.label}</td>
                {ideas.map((i) => {
                  const v = i.score[row.key];
                  const good = row.invert ? v <= 4 : v >= 7;
                  const bad = row.invert ? v >= 7 : v <= 3;
                  return (
                    <td key={i.id} className="px-3 py-2">
                      <span
                        className={cn(
                          "inline-block min-w-8 rounded-md px-2 py-0.5 text-center font-mono text-xs",
                          good && "bg-accent/15 text-accent",
                          bad && "bg-danger/15 text-danger",
                          !good && !bad && "bg-raised text-muted"
                        )}
                      >
                        {v}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <td className="py-2.5 pr-4 font-medium text-ink">Weighted total</td>
              {ideas.map((i) => (
                <td key={i.id} className="px-3 py-2.5 font-mono text-sm font-semibold text-accent">
                  {i.totalScore}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </CardBody>
    </Card>
  );
}
