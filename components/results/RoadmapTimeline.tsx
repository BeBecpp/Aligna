import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { RoadmapItem } from "@/types/analysis";

export function RoadmapTimeline({ roadmap }: { roadmap: RoadmapItem[] }) {
  return (
    <Card>
      <CardHeader eyebrow="I · 7-day MVP roadmap" title="Day-by-day execution plan" />
      <CardBody>
        <ol className="relative space-y-5 border-l border-line pl-6">
          {roadmap.map((item) => (
            <li key={item.day} className="relative">
              <span className="absolute -left-[31px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-accent/40 bg-bg font-mono text-[10px] font-semibold text-accent">
                {item.day}
              </span>
              <h4 className="text-sm font-semibold">
                Day {item.day}: {item.title}
                <span className="ml-2 text-xs font-normal text-faint">{item.focus}</span>
              </h4>
              <ul className="mt-1 space-y-0.5">
                {item.deliverables.map((d) => (
                  <li key={d} className="text-sm text-muted">— {d}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </CardBody>
    </Card>
  );
}
