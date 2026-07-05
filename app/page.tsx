"use client";

import { DiscussionInput } from "@/components/analysis/DiscussionInput";
import { ErrorState } from "@/components/analysis/ErrorState";
import { LoadingState } from "@/components/analysis/LoadingState";
import { AiModeSection } from "@/components/home/AiModeSection";
import { FeatureCards } from "@/components/home/FeatureCards";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { AppShell } from "@/components/layout/AppShell";
import { Navbar } from "@/components/layout/Navbar";
import { ResultsDashboard } from "@/components/results/ResultsDashboard";
import type { AnalysisInput, AnalysisResult } from "@/types/analysis";
import { useCallback, useState } from "react";

type View = "home" | "loading" | "results" | "error";

/** Minimum loading duration so the staged pipeline messages are readable. */
const MIN_LOADING_MS = 2600;

export default function HomePage() {
  const [view, setView] = useState<View>("home");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [sampleSignal, setSampleSignal] = useState(0);

  const scrollToInput = useCallback(() => {
    document.getElementById("input")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const loadSampleAndScroll = useCallback(() => {
    setSampleSignal((s) => s + 1);
    scrollToInput();
  }, [scrollToInput]);

  const analyze = useCallback(async (input: AnalysisInput) => {
    setView("loading");
    window.scrollTo({ top: 0, behavior: "smooth" });
    const startedAt = Date.now();
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Analysis failed.");

      // Keep the pipeline animation visible for a moment.
      const elapsed = Date.now() - startedAt;
      if (elapsed < MIN_LOADING_MS) {
        await new Promise((r) => setTimeout(r, MIN_LOADING_MS - elapsed));
      }
      setResult(data as AnalysisResult);
      setView("results");
      window.scrollTo({ top: 0 });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Unexpected error.");
      setView("error");
    }
  }, []);

  const reset = useCallback(() => {
    setView("home");
    setResult(null);
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <>
      <Navbar onNewAnalysis={view === "results" ? reset : scrollToInput} />
      <AppShell>
        {view === "loading" && <LoadingState />}
        {view === "error" && <ErrorState message={errorMessage} onRetry={reset} />}
        {view === "results" && result && (
          <ResultsDashboard result={result} onReset={reset} />
        )}
        {view === "home" && (
          <>
            <HeroSection onStart={scrollToInput} onLoadSample={loadSampleAndScroll} />
            <DiscussionInput
              onAnalyze={analyze}
              loading={false}
              sampleSignal={sampleSignal}
            />
            <FeatureCards />
            <HowItWorks />
            <AiModeSection />
          </>
        )}
      </AppShell>
    </>
  );
}
