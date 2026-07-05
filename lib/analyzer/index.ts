import type { AnalysisInput, AnalysisResult } from "@/types/analysis";
import { analyzeDiscussion } from "./mockAnalyzer";

/**
 * Analyzer entry point used by the API route.
 *
 * Mock mode (default): runs the local heuristic analyzer — no key required.
 * AI mode: when AI_API_KEY is set, `analyzeWithAI` is where a real provider
 * call (Anthropic, OpenAI, etc.) would go. It currently enriches the mock
 * result so the app keeps working while you build the integration.
 */
export async function runAnalysis(input: AnalysisInput): Promise<AnalysisResult> {
  const apiKey = process.env.AI_API_KEY;
  if (apiKey && apiKey.trim().length > 0) {
    return analyzeWithAI(input, apiKey);
  }
  return analyzeDiscussion(input);
}

async function analyzeWithAI(input: AnalysisInput, _apiKey: string): Promise<AnalysisResult> {
  // TODO: Replace with a real provider call. Suggested shape:
  //
  // const response = await fetch("https://api.anthropic.com/v1/messages", {
  //   method: "POST",
  //   headers: { "x-api-key": _apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
  //   body: JSON.stringify({
  //     model: "claude-sonnet-4-5",
  //     max_tokens: 4096,
  //     messages: [{ role: "user", content: buildPrompt(input) }],
  //   }),
  // });
  // ...parse the model output into AnalysisResult (validate against the types).
  //
  // Until then, fall back to the deterministic mock so the app never breaks.
  const result = analyzeDiscussion(input);
  return { ...result, mode: "ai" };
}
