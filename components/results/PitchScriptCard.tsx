import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { PitchScript } from "@/types/analysis";

const ORDER: Array<{ key: keyof PitchScript; label: string }> = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "whyNow", label: "Why now" },
  { key: "demo", label: "Demo" },
  { key: "impact", label: "Impact" },
  { key: "closing", label: "Closing line" },
];

export function PitchScriptCard({ pitch }: { pitch: PitchScript }) {
  return (
    <Card>
      <CardHeader eyebrow="K · Pitch script" title="2-minute pitch, ready to rehearse" />
      <CardBody className="space-y-3">
        {ORDER.map(({ key, label }) => (
          <div key={key} className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">{label}</p>
            <p className="text-sm leading-relaxed text-ink/90">{pitch[key]}</p>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}
