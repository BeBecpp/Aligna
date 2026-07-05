import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { RiskItem } from "@/types/analysis";
import { ShieldCheck } from "lucide-react";

export function RiskAnalysisCard({ risks }: { risks: RiskItem[] }) {
  return (
    <Card>
      <CardHeader eyebrow="M · Risk analysis" title="What could go wrong — and the fix" />
      <CardBody className="space-y-3">
        {risks.map((r) => (
          <div key={r.title} className="rounded-lg border border-line bg-raised px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-semibold">{r.title}</h4>
              <Badge>{r.category}</Badge>
              <Badge tone={r.level === "high" ? "danger" : r.level === "medium" ? "warn" : "neutral"}>{r.level}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted">{r.description}</p>
            <p className="mt-2 flex gap-2 text-sm text-ink/90">
              <ShieldCheck size={15} className="mt-0.5 shrink-0 text-accent" /> {r.mitigation}
            </p>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}
