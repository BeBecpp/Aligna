import { NextResponse } from "next/server";
import { runAnalysis } from "@/lib/analyzer";
import type { AnalysisInput } from "@/types/analysis";

export async function POST(request: Request) {
  let body: AnalysisInput;
  try {
    body = (await request.json()) as AnalysisInput;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.discussion || body.discussion.trim().length === 0) {
    return NextResponse.json(
      { error: "Paste a team discussion before analyzing." },
      { status: 422 }
    );
  }

  try {
    const result = await runAnalysis(body);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Analysis failed:", err);
    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}
