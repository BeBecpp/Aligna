import { Card, CardBody } from "@/components/ui/Card";
import type { TeamMember } from "@/types/analysis";

export function TeamPositionCard({ member }: { member: TeamMember }) {
  return (
    <Card>
      <CardBody>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-sm font-semibold text-accent">
            {member.name.charAt(0).toUpperCase()}
          </span>
          <div>
            <h3 className="font-display text-sm font-semibold">{member.name}</h3>
            <p className="text-xs text-faint">{member.suggestedRole}</p>
          </div>
        </div>
        <dl className="mt-3 space-y-2 text-sm">
          <div>
            <dt className="text-xs text-faint">Supports</dt>
            <dd className="text-ink/90">{member.supports}</dd>
          </div>
          <div>
            <dt className="text-xs text-faint">Concern</dt>
            <dd className="text-muted">{member.concerns}</dd>
          </div>
          <div>
            <dt className="text-xs text-faint">Likely strength</dt>
            <dd className="text-muted">{member.likelyStrength}</dd>
          </div>
        </dl>
      </CardBody>
    </Card>
  );
}
