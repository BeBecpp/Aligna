import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { HybridConcept } from "@/types/analysis";
import { Ban, Combine } from "lucide-react";

export function HybridConceptCard({ concept }: { concept: HybridConcept }) {
  return (
    <Card>
      <CardHeader
        eyebrow="H · Best hybrid concept"
        title={concept.productName}
        description={concept.oneLiner}
      />
      <CardBody className="space-y-4">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-faint">Core features</p>
          <ul className="space-y-1.5">
            {concept.coreFeatures.map((f) => (
              <li key={f} className="flex gap-2 text-sm text-ink/90">
                <Combine size={15} className="mt-0.5 shrink-0 text-accent" /> {f}
              </li>
            ))}
          </ul>
        </div>
        <p className="rounded-lg bg-raised px-4 py-3 text-sm text-muted">
          <span className="font-medium text-ink/80">Why this hybrid wins:</span> {concept.whyBetter}
        </p>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-faint">Avoid</p>
          <ul className="space-y-1.5">
            {concept.avoid.map((a) => (
              <li key={a} className="flex gap-2 text-sm text-muted">
                <Ban size={15} className="mt-0.5 shrink-0 text-danger" /> {a}
              </li>
            ))}
          </ul>
        </div>
      </CardBody>
    </Card>
  );
}
