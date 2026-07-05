"use client";

import { Button } from "@/components/ui/Button";
import { copyReport, downloadJson, downloadMarkdown } from "@/lib/export/download";
import type { AnalysisResult } from "@/types/analysis";
import { Check, Copy, FileDown, FileJson } from "lucide-react";
import { useState } from "react";

export function ExportButtons({ result }: { result: AnalysisResult }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyReport(result);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="secondary" size="sm" onClick={handleCopy}>
        {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
        {copied ? "Copied" : "Copy full report"}
      </Button>
      <Button variant="secondary" size="sm" onClick={() => downloadMarkdown(result)}>
        <FileDown size={14} /> Download Markdown
      </Button>
      <Button variant="secondary" size="sm" onClick={() => downloadJson(result)}>
        <FileJson size={14} /> Download JSON
      </Button>
    </div>
  );
}
