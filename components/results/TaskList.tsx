import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { TaskItem } from "@/types/analysis";

const AREA_TONE: Record<TaskItem["area"], "neutral" | "accent" | "warn"> = {
  setup: "neutral", frontend: "accent", backend: "accent", ai: "warn", design: "neutral", demo: "warn",
};

export function TaskList({ tasks }: { tasks: TaskItem[] }) {
  return (
    <Card>
      <CardHeader eyebrow="L · Task breakdown" title="GitHub-style issues" description="Paste straight into your tracker." />
      <CardBody className="divide-y divide-line/60">
        {tasks.map((t) => (
          <div key={t.id} className="flex flex-wrap items-center gap-2 py-2.5 first:pt-0 last:pb-0">
            <span className="font-mono text-xs text-faint">{t.id}</span>
            <span className="flex-1 text-sm text-ink/90">{t.title}</span>
            <Badge tone={AREA_TONE[t.area]}>{t.area}</Badge>
            <Badge tone={t.priority === "P0" ? "danger" : t.priority === "P1" ? "warn" : "neutral"}>{t.priority}</Badge>
            <span className="font-mono text-xs text-faint">D{t.day}</span>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}
