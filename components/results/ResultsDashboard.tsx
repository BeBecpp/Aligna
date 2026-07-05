"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { AnalysisResult } from "@/types/analysis";
import { ArrowLeft, Flag } from "lucide-react";
import { ComparisonTable } from "./ComparisonTable";
import { ConflictMap } from "./ConflictMap";
import { ExecutiveSummaryCard } from "./ExecutiveSummaryCard";
import { ExportButtons } from "./ExportButtons";
import { HybridConceptCard } from "./HybridConceptCard";
import { IdeaCard } from "./IdeaCard";
import { PitchScriptCard } from "./PitchScriptCard";
import { RecommendationCard } from "./RecommendationCard";
import { RiskAnalysisCard } from "./RiskAnalysisCard";
import { RoadmapTimeline } from "./RoadmapTimeline";
import { RoleAssignmentCard } from "./RoleAssignmentCard";
import { ScoreCard } from "./ScoreCard";
import { TaskList } from "./TaskList";
import { TeamPositionCard } from "./TeamPositionCard";
import { EmptyState } from "@/components/analysis/EmptyState";

const SECTIONS = [
  { id: "summary", label: "Summary" },
  { id: "ideas", label: "Ideas" },
  { id: "team", label: "Team" },
  { id: "conflicts", label: "Conflicts" },
  { id: "comparison", label: "Comparison" },
  { id: "decision", label: "Decision" },
  { id: "roadmap", label: "Roadmap" },
  { id: "roles", label: "Roles" },
  { id: "pitch", label: "Pitch" },
  { id: "tasks", label: "Tasks" },
  { id: "risks", label: "Risks" },
];

export function ResultsDashboard({
  result,
  onReset,
}: {
  result: AnalysisResult;
  onReset: () => void;
}) {
  return (
    <div className="animate-rise">
      {/* Dashboard header */}
      <div className="border-b border-line bg-surface/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="label-eyebrow">Decision report</p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">
              Results dashboard
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onReset}>
              <ArrowLeft size={14} /> New analysis
            </Button>
            <ExportButtons result={result} />
          </div>
        </div>
        {/* Section nav */}
        <nav className="mx-auto max-w-6xl overflow-x-auto px-4 sm:px-6">
          <div className="flex gap-1 pb-3">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="focus-ring whitespace-nowrap rounded-md px-2.5 py-1 text-xs text-muted transition-colors hover:bg-raised hover:text-ink"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <section id="summary" className="scroll-mt-32">
          <ExecutiveSummaryCard result={result} />
        </section>

        <section id="ideas" className="scroll-mt-32 space-y-3">
          <h2 className="label-eyebrow">B · Detected project ideas</h2>
          {result.ideas.length === 0 ? (
            <EmptyState message="No ideas detected in this discussion." />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {result.ideas.map((idea, i) => (
                <IdeaCard key={idea.id} idea={idea} rank={i + 1} />
              ))}
            </div>
          )}
        </section>

        <section id="team" className="scroll-mt-32 space-y-3">
          <h2 className="label-eyebrow">C · Team member positions</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.teamPositions.map((m) => (
              <TeamPositionCard key={m.name} member={m} />
            ))}
          </div>
        </section>

        <section id="conflicts" className="scroll-mt-32">
          <ConflictMap conflicts={result.conflicts} />
        </section>

        <section id="comparison" className="scroll-mt-32 space-y-6">
          <ComparisonTable ideas={result.ideas} />
          <div className="space-y-3">
            <h2 className="label-eyebrow">F · Score cards</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {result.ideas.map((idea) => (
                <ScoreCard key={idea.id} idea={idea} />
              ))}
            </div>
          </div>
        </section>

        <section id="decision" className="scroll-mt-32 space-y-6">
          <RecommendationCard rec={result.recommendation} />
          {result.hybridConcept && <HybridConceptCard concept={result.hybridConcept} />}
        </section>

        <section id="roadmap" className="scroll-mt-32">
          <RoadmapTimeline roadmap={result.roadmap} />
        </section>

        <section id="roles" className="scroll-mt-32">
          <RoleAssignmentCard roles={result.roles} />
        </section>

        <section id="pitch" className="scroll-mt-32">
          <PitchScriptCard pitch={result.pitch} />
        </section>

        <section id="tasks" className="scroll-mt-32">
          <TaskList tasks={result.tasks} />
        </section>

        <section id="risks" className="scroll-mt-32">
          <RiskAnalysisCard risks={result.risks} />
        </section>

        {/* N · Final decision */}
        <section id="final" className="scroll-mt-32">
          <Card className="border-accent/50">
            <CardHeader eyebrow="N · Final decision" title="The direct answer" />
            <CardBody className="space-y-3">
              <p className="flex items-start gap-2 font-display text-lg font-semibold leading-snug">
                <Flag size={18} className="mt-1 shrink-0 text-accent" />
                Build: {result.finalDecision.build}
              </p>
              <p className="text-sm leading-relaxed text-ink/90">{result.finalDecision.why}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-line bg-raised px-4 py-3">
                  <p className="text-xs text-faint">Start with</p>
                  <p className="mt-1 text-sm text-ink/90">{result.finalDecision.first}</p>
                </div>
                <div className="rounded-lg border border-line bg-raised px-4 py-3">
                  <p className="text-xs text-faint">Ignore for MVP</p>
                  <p className="mt-1 text-sm text-muted">{result.finalDecision.ignore.join(" · ")}</p>
                </div>
              </div>
              <div className="border-t border-line pt-4">
                <ExportButtons result={result} />
              </div>
            </CardBody>
          </Card>
        </section>
      </div>
    </div>
  );
}
