"use client";

import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/Button";

/** Logo mark: three lines converging into one — the "alignment" signature. */
function LogoMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 5h8M3 12h14M3 19h8" stroke="rgb(var(--faint))" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 5l7 7-7 7" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Navbar({ onNewAnalysis }: { onNewAnalysis?: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="focus-ring flex items-center gap-2 rounded-md">
          <LogoMark />
          <span className="font-display text-[17px] font-semibold tracking-tight">Aligna</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          <a href="#features" className="transition-colors hover:text-ink">Features</a>
          <a href="#how-it-works" className="transition-colors hover:text-ink">How it works</a>
          <a href="#ai-mode" className="transition-colors hover:text-ink">AI mode</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button size="sm" onClick={onNewAnalysis}>Analyze Discussion</Button>
        </div>
      </div>
    </header>
  );
}
