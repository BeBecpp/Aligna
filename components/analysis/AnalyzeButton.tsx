"use client";

import { Button } from "@/components/ui/Button";
import { Loader2, Zap } from "lucide-react";

export function AnalyzeButton({ onClick, loading }: { onClick: () => void; loading: boolean }) {
  return (
    <Button size="lg" onClick={onClick} disabled={loading} className="min-w-52">
      {loading ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
      {loading ? "Analyzing…" : "Analyze Discussion"}
    </Button>
  );
}
