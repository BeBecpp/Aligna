import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { RoleAssignment } from "@/types/analysis";

export function RoleAssignmentCard({ roles }: { roles: RoleAssignment[] }) {
  return (
    <Card>
      <CardHeader eyebrow="J · Team role assignment" title="Who owns what" />
      <CardBody className="grid gap-3 sm:grid-cols-2">
        {roles.map((r) => (
          <div key={r.role} className="rounded-lg border border-line bg-raised px-4 py-3">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="text-sm font-semibold">{r.role}</h4>
              <span className="text-xs font-medium text-accent">{r.assignedTo}</span>
            </div>
            <p className="mt-1 text-xs text-faint">{r.reason}</p>
            <ul className="mt-2 space-y-0.5">
              {r.responsibilities.map((resp) => (
                <li key={resp} className="text-xs text-muted">• {resp}</li>
              ))}
            </ul>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}
