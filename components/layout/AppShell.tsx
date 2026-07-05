import type { ReactNode } from "react";

/** Page frame: consistent max-width, spacing and footer. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <main className="flex-1">{children}</main>
      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-faint sm:flex-row sm:px-6">
          <p>Aligna — turn team chaos into a clear project direction.</p>
          <p className="font-mono text-xs">MVP · Mock AI mode · no data leaves your machine</p>
        </div>
      </footer>
    </div>
  );
}
