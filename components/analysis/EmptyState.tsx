import { Inbox } from "lucide-react";

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-line px-6 py-10 text-center">
      <Inbox size={20} className="text-faint" />
      <p className="text-sm text-muted">{message}</p>
    </div>
  );
}
