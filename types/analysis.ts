/** Core data model shared by the analyzer, API route, dashboard and export utilities. */

export type SkillLevel = "beginner" | "intermediate" | "advanced" | "mixed";

export interface AnalysisInput {
  discussion: string;
  teamMembers?: string[];
  projectGoal?: string;
  deadline?: string;
  skillLevel?: SkillLevel;
}

export interface TeamMember {
  name: string;
  supports: string;
  concerns: string;
  likelyStrength: string;
  suggestedRole: string;
}

export interface IdeaScore {
  feasibility: number;
  wowFactor: number;
  mvpSpeed: number;
  technicalRisk: number; // higher = riskier
  presentationValue: number;
  longTermPotential: number;
  monetizationPotential: number;
  teamFit: number;
}

export interface ProjectIdea {
  id: string;
  name: string;
  description: string;
  mainSupporter?: string;
  strengths: string[];
  weaknesses: string[];
  bestUseCase: string;
  score: IdeaScore;
  totalScore: number; // weighted 0–10
}

export type ConflictType =
  | "vision"
  | "scope"
  | "feasibility"
  | "deadline"
  | "wow-factor";

export interface Conflict {
  type: ConflictType;
  title: string;
  description: string;
  between: string[];
  severity: "low" | "medium" | "high";
  resolution: string;
}

export interface Recommendation {
  kind: "single" | "hybrid";
  ideaName: string;
  headline: string;
  reasoning: string[];
  tradeoffs: string[];
  buildFirst: string;
  ignoreForMvp: string[];
}

export interface HybridConcept {
  productName: string;
  oneLiner: string;
  coreFeatures: string[];
  whyBetter: string;
  avoid: string[];
}

export interface RoadmapItem {
  day: number;
  title: string;
  focus: string;
  deliverables: string[];
}

export interface RoleAssignment {
  role: string;
  assignedTo: string;
  reason: string;
  responsibilities: string[];
}

export interface TaskItem {
  id: string;
  title: string;
  area: "setup" | "frontend" | "backend" | "ai" | "design" | "demo";
  priority: "P0" | "P1" | "P2";
  day: number;
}

export interface RiskItem {
  category: "scope" | "technical" | "time" | "team" | "demo";
  title: string;
  description: string;
  level: "low" | "medium" | "high";
  mitigation: string;
}

export interface PitchScript {
  problem: string;
  solution: string;
  whyNow: string;
  demo: string;
  impact: string;
  closing: string;
}

export interface AnalysisResult {
  generatedAt: string;
  mode: "mock" | "ai";
  executiveSummary: string;
  ideas: ProjectIdea[];
  teamPositions: TeamMember[];
  conflicts: Conflict[];
  recommendation: Recommendation;
  hybridConcept: HybridConcept | null;
  roadmap: RoadmapItem[];
  roles: RoleAssignment[];
  pitch: PitchScript;
  tasks: TaskItem[];
  risks: RiskItem[];
  finalDecision: {
    build: string;
    why: string;
    first: string;
    ignore: string[];
  };
}
