"use client";

import { Check, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

const STAGES = [
  "Reading team discussion",
  "Detecting project ideas",
  "Mapping conflicts",
  "Scoring feasibility",
  "Building MVP roadmap",
  "Preparing final recommendation",
];

/** Staged loading indicator that walks through the analysis pipeline. */
export function LoadingState() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStage((s) => Math.min(s + 1, STAGES.length - 1));
    }, 420);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mx-auto max-w-md px-4 py-24 sm:px-6" aria-live="polite">
      <div className="card px-6 py-6">
        <p className="label-eyebrow mb-4">Analyzing</p>
        <ul className="space-y-3">
          {STAGES.map((label, i) => (
            <li key={label} className="flex items-center gap-3 text-sm">
              {i < stage ? (
                <Check size={15} className="text-accent" />
              ) : i === stage ? (
                <Loader2 size={15} className="animate-spin text-accent" />
              ) : (
                <span className="h-[15px] w-[15px] rounded-full border border-line" />
              )}
              <span className={i <= stage ? "text-ink" : "text-faint"}>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
