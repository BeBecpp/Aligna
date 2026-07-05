"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { AnalysisInput, SkillLevel } from "@/types/analysis";
import { SAMPLE_DISCUSSION, SAMPLE_META } from "@/data/sampleDiscussion";
import { FileText } from "lucide-react";
import { useState } from "react";
import { AnalyzeButton } from "./AnalyzeButton";

interface Props {
  onAnalyze: (input: AnalysisInput) => void;
  loading: boolean;
  /** Increment to force-load the sample from outside (hero button). */
  sampleSignal: number;
}

export function DiscussionInput({ onAnalyze, loading, sampleSignal }: Props) {
  const [discussion, setDiscussion] = useState("");
  const [members, setMembers] = useState("");
  const [goal, setGoal] = useState("");
  const [deadline, setDeadline] = useState("");
  const [skill, setSkill] = useState<SkillLevel>("mixed");
  const [error, setError] = useState<string | null>(null);
  const [lastSignal, setLastSignal] = useState(0);

  // Load sample when the hero button fires (signal changes).
  if (sampleSignal !== lastSignal) {
    setLastSignal(sampleSignal);
    if (sampleSignal > 0) loadSample();
  }

  function loadSample() {
    setDiscussion(SAMPLE_DISCUSSION);
    setMembers(SAMPLE_META.teamMembers);
    setGoal(SAMPLE_META.projectGoal);
    setDeadline(SAMPLE_META.deadline);
    setSkill(SAMPLE_META.skillLevel);
    setError(null);
  }

  function submit() {
    if (discussion.trim().length === 0) {
      setError("Paste a team discussion first — or load the sample to see how it works.");
      return;
    }
    setError(null);
    onAnalyze({
      discussion,
      teamMembers: members.split(",").map((m) => m.trim()).filter(Boolean),
      projectGoal: goal.trim() || undefined,
      deadline: deadline.trim() || undefined,
      skillLevel: skill,
    });
  }

  const inputCls =
    "focus-ring w-full rounded-lg border border-line bg-raised px-3 py-2 text-sm text-ink placeholder:text-faint";

  return (
    <section id="input" className="mx-auto max-w-4xl scroll-mt-20 px-4 pb-20 sm:px-6">
      <Card className="shadow-pop">
        <CardHeader
          eyebrow="Step 1"
          title="Paste your team discussion"
          description="Discord chat, meeting notes or a brainstorm dump. 'Name: message' lines help Aligna detect positions."
          action={
            <Button variant="ghost" size="sm" onClick={loadSample} disabled={loading}>
              <FileText size={14} />
              Load Sample Discussion
            </Button>
          }
        />
        <CardBody className="space-y-4">
          <textarea
            value={discussion}
            onChange={(e) => { setDiscussion(e.target.value); if (error) setError(null); }}
            rows={10}
            placeholder={"Anu: I think we should build...\nTemuulen: but that's too complicated, what about...\nBilguun: honestly I'm not sure..."}
            className={`${inputCls} min-h-[220px] resize-y font-mono text-[13px] leading-relaxed`}
            aria-label="Team discussion text"
          />
          {error && (
            <p role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
              {error}
            </p>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block text-xs text-muted">Team members (optional, comma separated)</span>
              <input value={members} onChange={(e) => setMembers(e.target.value)} placeholder="Anu, Temuulen, Bilguun" className={inputCls} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-xs text-muted">Project goal (optional)</span>
              <input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Win the hackathon" className={inputCls} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-xs text-muted">Deadline (optional)</span>
              <input value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="7 days / June 16" className={inputCls} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-xs text-muted">Team skill level</span>
              <select value={skill} onChange={(e) => setSkill(e.target.value as SkillLevel)} className={inputCls}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="mixed">Mixed</option>
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <p className="hidden text-xs text-faint sm:block">
              Mock AI mode — analysis runs locally, nothing is sent to third parties.
            </p>
            <AnalyzeButton onClick={submit} loading={loading} />
          </div>
        </CardBody>
      </Card>
    </section>
  );
}
