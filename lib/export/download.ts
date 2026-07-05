import type { AnalysisResult } from "@/types/analysis";
import { toMarkdown } from "./markdown";

/** Trigger a browser download for arbitrary text content. */
export function downloadText(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function downloadMarkdown(result: AnalysisResult) {
  downloadText("aligna-report.md", toMarkdown(result), "text/markdown");
}

export function downloadJson(result: AnalysisResult) {
  downloadText("aligna-report.json", JSON.stringify(result, null, 2), "application/json");
}

export async function copyReport(result: AnalysisResult): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(toMarkdown(result));
    return true;
  } catch {
    return false;
  }
}
