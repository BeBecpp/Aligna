import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { AnalysisResult } from "@/types/analysis";

export function ExecutiveSummaryCard({ result }: { result: AnalysisResult }) {
  return (
    <Card>
      <CardHeader
        eyebrow="A · Executive summary"
        title="What happened in this discussion"
        action={<Badge tone={result.mode === "mock" ? "neutral" : "accent"}>{result.mode === "mock" ? "Mock AI" : "AI"} mode</Badge>}
      />
      <CardBody>
        <p className="text-[15px] leading-relaxed text-ink/90">{result.executiveSummary}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Ideas detected", value: result.ideas.length },
            { label: "Team positions", value: result.teamPositions.length },
            { label: "Conflicts", value: result.conflicts.length },
            { label: "Top score", value: `${result.ideas[0]?.totalScore ?? "—"}/10` },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-line bg-raised px-3 py-2.5">
              <p className="font-display text-lg font-semibold text-accent">{s.value}</p>
              <p className="text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
