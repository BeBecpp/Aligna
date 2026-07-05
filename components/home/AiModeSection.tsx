import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { KeyRound, Cpu } from "lucide-react";

/** Settings / AI mode explainer: mock by default, env-var placeholder for real AI. */
export function AiModeSection() {
  return (
    <section id="ai-mode" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <Card>
        <CardHeader
          eyebrow="Settings · AI mode"
          title="Mock AI by default. Real AI when you're ready."
        />
        <CardBody className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-3">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Cpu size={15} className="text-accent" /> Mock mode (active)
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              A local heuristic analyzer parses speakers, ideas and disagreement language,
              then generates the full structured report. Works offline, no API key, no cost —
              perfect for demos.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-raised px-4 py-3">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <KeyRound size={15} className="text-muted" /> Real AI mode
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Add a provider key and plug your call into{" "}
              <code className="rounded bg-surface px-1 py-0.5 font-mono text-xs">lib/analyzer/index.ts</code>:
            </p>
            <pre className="mt-2 rounded-md bg-surface px-3 py-2 font-mono text-xs text-muted">
{`# .env.local
AI_API_KEY=your-key-here`}
            </pre>
          </div>
        </CardBody>
      </Card>
    </section>
  );
}
