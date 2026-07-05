"use client";

import { Button } from "@/components/ui/Button";
import { ArrowDown, Sparkles } from "lucide-react";

/**
 * Hero with the signature "convergence" graphic: scattered discussion lines
 * on the left converge into a single aligned direction on the right.
 */
function ConvergenceGraphic() {
  const paths = [
    "M0 8 C 90 8, 150 60, 300 60",
    "M0 34 C 100 34, 160 60, 300 60",
    "M0 60 L 300 60",
    "M0 86 C 100 86, 160 60, 300 60",
    "M0 112 C 90 112, 150 60, 300 60",
  ];
  return (
    <svg
      viewBox="0 0 420 120"
      className="mx-auto mt-12 w-full max-w-lg"
      fill="none"
      aria-hidden
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={i === 2 ? "rgb(var(--accent) / 0.5)" : "rgb(var(--line))"}
          strokeWidth="1.5"
          strokeDasharray={i === 2 ? undefined : "3 5"}
        />
      ))}
      <path d="M300 60 L 412 60" stroke="rgb(var(--accent))" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M404 52 L 414 60 L 404 68" stroke="rgb(var(--accent))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="300" cy="60" r="4" fill="rgb(var(--accent))" />
      <text x="0" y="128" className="fill-current text-faint" fontSize="9" fontFamily="var(--font-mono)">
        5 opinions
      </text>
      <text x="332" y="50" className="fill-current text-faint" fontSize="9" fontFamily="var(--font-mono)">
        1 direction
      </text>
    </svg>
  );
}

export function HeroSection({
  onStart,
  onLoadSample,
}: {
  onStart: () => void;
  onLoadSample: () => void;
}) {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-20 text-center sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-3xl">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
          <Sparkles size={13} className="text-accent" />
          AI decision workspace for teams
        </p>
        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
          Turn messy team discussions into{" "}
          <span className="text-accent">clear project decisions.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Paste a Discord chat, meeting note or brainstorm. Aligna detects the ideas,
          maps the conflicts, scores every direction — and hands your team a decision,
          a roadmap and a pitch.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={onStart}>
            Analyze Discussion
            <ArrowDown size={16} />
          </Button>
          <Button size="lg" variant="secondary" onClick={onLoadSample}>
            Load Sample Discussion
          </Button>
        </div>
        <ConvergenceGraphic />
      </div>
    </section>
  );
}
