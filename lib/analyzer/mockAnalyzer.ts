import type {
  AnalysisInput,
  AnalysisResult,
  Conflict,
  HybridConcept,
  IdeaScore,
  ProjectIdea,
  RiskItem,
  RoadmapItem,
  RoleAssignment,
  TaskItem,
  TeamMember,
} from "@/types/analysis";

/**
 * Local mock analyzer.
 *
 * It parses the raw discussion with lightweight heuristics (speaker labels,
 * idea keywords, preference/disagreement language) and produces a complete,
 * deterministic AnalysisResult. No network calls, no API key.
 */

// ---------------------------------------------------------------------------
// Small deterministic helpers
// ---------------------------------------------------------------------------

/** Stable string hash so the same input always produces the same scores. */
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Deterministic jitter in [-spread, +spread] derived from a seed string. */
function jitter(seed: string, spread = 1): number {
  return ((hash(seed) % 200) / 100 - 1) * spread;
}

function clampScore(n: number): number {
  return Math.max(1, Math.min(10, Math.round(n)));
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ---------------------------------------------------------------------------
// Parsing heuristics
// ---------------------------------------------------------------------------

const SPEAKER_RE = /^\s*[@#]?([A-Za-zА-Яа-яЁёӨөҮү][\w.\-А-Яа-яЁёӨөҮү]{1,20})\s*[:：]\s*(.+)$/;

const NON_NAMES = new Set([
  "http", "https", "note", "notes", "todo", "idea", "plan", "goal",
  "warning", "error", "day", "step", "option", "topic", "meeting",
]);

interface Utterance {
  speaker: string;
  text: string;
}

/** Extract "Name: message" style utterances from chat-like text. */
function parseUtterances(raw: string): Utterance[] {
  const out: Utterance[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(SPEAKER_RE);
    if (!m) continue;
    const name = m[1].trim();
    if (NON_NAMES.has(name.toLowerCase())) continue;
    out.push({ speaker: capitalize(name), text: m[2].trim() });
  }
  return out;
}

const VISION_WORDS = /(impressive|ambitious|wow|amazing|huge|big|3d|vr|ar|revolutionary|long[- ]term|dream|epic|spectacular)/gi;
const PRACTICAL_WORDS = /(practical|simple|realistic|mvp|feasible|quick|fast|small|doable|finish|ship|deadline|useful|serious about)/gi;
const UNSURE_WORDS = /(not sure|unsure|maybe|either|both|fair|vote|decide|whatever|don'?t know|idk|мэдэхгүй)/gi;

/** Sentences that look like a proposed idea. */
const IDEA_HINT = /\b(build|make|create|app|platform|tool|website|site|bot|game|dashboard|assistant|tracker|generator|api|extension)\b|идэвх|хийе|бүтээе/i;

/** Sentences that dismiss an idea rather than propose one. */
const NEGATIVE_HINT = /(boring|unfinished|broken|zero wow|too (hard|big|slow|risky|complicated|high)|can'?t|won'?t|no way|everyone builds|that'?s a whole|has zero|is dead|regret|none of us|risk is)/i;

const STOP_TOKENS = new Set([
  "a", "an", "the", "and", "or", "but", "with", "for", "our", "your", "this",
  "that", "like", "some", "one", "practical", "simple", "impressive", "amazing",
  "huge", "boring", "unfinished", "whole", "visually", "virtual", "should", "could",
  "build", "make", "create", "we",
]);

function meaningfulTokens(label: string): string[] {
  return label
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOP_TOKENS.has(t));
}

function countMatches(re: RegExp, text: string): number {
  re.lastIndex = 0;
  return (text.match(re) ?? []).length;
}

interface DetectedIdea {
  label: string;
  detail: string;
  supporter?: string;
  flavor: "visionary" | "practical" | "neutral";
}

/** Try to pull a short idea label out of a sentence. */
function extractIdeaLabel(text: string): string {
  // Look for "an X app/tool/platform/..." style noun phrases.
  const m = text.match(
    /(?:an?|the)\s+([\w\s-]{3,40}?)\s+(app|platform|tool|bot|game|dashboard|assistant|tracker|generator|website|extension)/i
  );
  if (m) return capitalize(`${m[1].trim()} ${m[2]}`.replace(/\s+/g, " "));
  // Fallback: first ~6 meaningful words.
  const words = text
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 6)
    .join(" ");
  return capitalize(words || "Team concept");
}

function detectIdeas(utterances: Utterance[], raw: string): DetectedIdea[] {
  const ideas: DetectedIdea[] = [];

  const consider = (text: string, supporter?: string) => {
    if (!IDEA_HINT.test(text)) return;
    // Skip rebuttals ("an unfinished 3D game has zero wow factor") — those
    // reference an idea to dismiss it, they don't propose one.
    if (NEGATIVE_HINT.test(text)) return;

    const label = extractIdeaLabel(text);
    const tokens = meaningfulTokens(label);
    if (tokens.length === 0) return;

    // Token-overlap dedup: "the practical app" merges into
    // "practical study-group matching app" instead of becoming a new idea.
    for (const existing of ideas) {
      const existingTokens = new Set(meaningfulTokens(existing.label));
      const overlap = tokens.filter((t) => existingTokens.has(t)).length;
      if (overlap / tokens.length >= 0.5) return; // keep first mention + supporter
    }

    const flavor: DetectedIdea["flavor"] =
      countMatches(VISION_WORDS, text) > countMatches(PRACTICAL_WORDS, text)
        ? "visionary"
        : countMatches(PRACTICAL_WORDS, text) > 0
          ? "practical"
          : "neutral";
    ideas.push({ label, detail: text, supporter, flavor });
  };

  if (utterances.length > 0) {
    for (const u of utterances) {
      for (const sentence of u.text.split(/(?<=[.!?])\s+/)) consider(sentence.trim(), u.speaker);
    }
  } else {
    for (const sentence of raw.split(/(?<=[.!?])\s+|\n+/)) consider(sentence.trim());
  }

  return ideas.slice(0, 3);
}

// ---------------------------------------------------------------------------
// Idea building
// ---------------------------------------------------------------------------

const FLAVOR_PROFILES: Record<DetectedIdea["flavor"], IdeaScore> = {
  visionary: {
    feasibility: 4, wowFactor: 9, mvpSpeed: 3, technicalRisk: 8,
    presentationValue: 9, longTermPotential: 9, monetizationPotential: 7, teamFit: 5,
  },
  practical: {
    feasibility: 9, wowFactor: 6, mvpSpeed: 9, technicalRisk: 3,
    presentationValue: 7, longTermPotential: 6, monetizationPotential: 6, teamFit: 8,
  },
  neutral: {
    feasibility: 7, wowFactor: 7, mvpSpeed: 6, technicalRisk: 5,
    presentationValue: 7, longTermPotential: 7, monetizationPotential: 6, teamFit: 7,
  },
};

/**
 * Weighted total. Note: technicalRisk is inverted — lower risk is better.
 * Feasibility and MVP speed are weighted above raw wow factor on purpose:
 * a shipped practical MVP beats an unfinished spectacular one.
 */
export function weightedTotal(s: IdeaScore): number {
  const total =
    s.feasibility * 0.2 +
    s.mvpSpeed * 0.16 +
    s.wowFactor * 0.14 +
    (11 - s.technicalRisk) * 0.14 +
    s.presentationValue * 0.12 +
    s.teamFit * 0.1 +
    s.longTermPotential * 0.08 +
    s.monetizationPotential * 0.06;
  return Math.round(total * 10) / 10;
}

function buildIdea(d: DetectedIdea, index: number): ProjectIdea {
  const base = FLAVOR_PROFILES[d.flavor];
  const score: IdeaScore = {
    feasibility: clampScore(base.feasibility + jitter(d.label + "f")),
    wowFactor: clampScore(base.wowFactor + jitter(d.label + "w")),
    mvpSpeed: clampScore(base.mvpSpeed + jitter(d.label + "m")),
    technicalRisk: clampScore(base.technicalRisk + jitter(d.label + "t")),
    presentationValue: clampScore(base.presentationValue + jitter(d.label + "p")),
    longTermPotential: clampScore(base.longTermPotential + jitter(d.label + "l")),
    monetizationPotential: clampScore(base.monetizationPotential + jitter(d.label + "$")),
    teamFit: clampScore(base.teamFit + jitter(d.label + "team")),
  };

  const strengthPool: Record<DetectedIdea["flavor"], string[]> = {
    visionary: [
      "High memorability — judges and users remember it",
      "Strong long-term product story",
      "Great visual demo potential",
    ],
    practical: [
      "Can realistically ship inside the deadline",
      "Small, well-understood technical surface",
      "Easy to explain in one sentence",
    ],
    neutral: [
      "Balanced scope with clear core value",
      "Room to grow after the first demo",
      "Understandable for a mixed-skill team",
    ],
  };
  const weaknessPool: Record<DetectedIdea["flavor"], string[]> = {
    visionary: [
      "Very hard to finish a convincing MVP in time",
      "High technical risk in unfamiliar territory",
      "Demo can collapse if one core piece fails",
    ],
    practical: [
      "Lower wow factor without a strong presentation angle",
      "Competitive space — differentiation needed",
      "May feel 'small' if pitched poorly",
    ],
    neutral: [
      "Value proposition needs sharpening",
      "Risk of building features nobody asked for",
      "Needs a clear demo moment",
    ],
  };
  const useCasePool: Record<DetectedIdea["flavor"], string> = {
    visionary: "Best when the team has extra time and wants maximum stage impact.",
    practical: "Best under a hard deadline where a working end-to-end demo wins.",
    neutral: "Best as a stable base that can absorb one standout feature.",
  };

  return {
    id: `idea-${index + 1}`,
    name: d.label,
    description: d.detail.length > 220 ? d.detail.slice(0, 217) + "…" : d.detail,
    mainSupporter: d.supporter,
    strengths: strengthPool[d.flavor],
    weaknesses: weaknessPool[d.flavor],
    bestUseCase: useCasePool[d.flavor],
    score,
    totalScore: weightedTotal(score),
  };
}

/** Fallback ideas when the input text is too short or unclear. */
function fallbackIdeas(goal?: string): DetectedIdea[] {
  const topic = goal?.trim() || "your project goal";
  return [
    {
      label: "Ambitious flagship concept",
      detail: `A visually impressive, long-term take on ${topic} — maximum wow factor, heavier build.`,
      flavor: "visionary",
    },
    {
      label: "Focused MVP concept",
      detail: `A small, practical version of ${topic} that can be finished and demoed end-to-end.`,
      flavor: "practical",
    },
  ];
}

// ---------------------------------------------------------------------------
// Team positions
// ---------------------------------------------------------------------------

const ROLE_BY_STANCE = {
  visionary: { strength: "Product vision & storytelling", role: "Pitch / demo lead" },
  practical: { strength: "Execution & scoping", role: "Product lead" },
  unsure: { strength: "Facilitation & quality checks", role: "QA / support across roles" },
} as const;

function detectPositions(
  utterances: Utterance[],
  providedNames: string[],
  ideas: ProjectIdea[]
): TeamMember[] {
  const bySpeaker = new Map<string, string[]>();
  for (const u of utterances) {
    const list = bySpeaker.get(u.speaker) ?? [];
    list.push(u.text);
    bySpeaker.set(u.speaker, list);
  }
  for (const name of providedNames) {
    const key = capitalize(name.trim());
    if (key && !bySpeaker.has(key)) bySpeaker.set(key, []);
  }

  const members: TeamMember[] = [];
  const visionaryIdea = ideas.find((i) => i.score.wowFactor >= 8);
  const practicalIdea = ideas.find((i) => i.score.feasibility >= 8);

  for (const [name, texts] of bySpeaker) {
    const joined = texts.join(" ");
    // Count-based stance: a pragmatist quoting "wow factor" in a rebuttal
    // should not be classified as a visionary.
    const vision = countMatches(VISION_WORDS, joined);
    const practical = countMatches(PRACTICAL_WORDS, joined);
    const unsure = countMatches(UNSURE_WORDS, joined);
    let stance: keyof typeof ROLE_BY_STANCE;
    if (unsure >= Math.max(vision, practical)) stance = "unsure";
    else if (vision > practical) stance = "visionary";
    else stance = "practical";

    const supportedIdea = ideas.find((i) => i.mainSupporter === name);
    const supports =
      supportedIdea?.name ??
      (stance === "visionary"
        ? visionaryIdea?.name ?? "the most ambitious direction"
        : stance === "practical"
          ? practicalIdea?.name ?? "the most shippable direction"
          : "a fair, structured team decision");

    const concerns =
      stance === "visionary"
        ? "Worried the project will feel too small or forgettable."
        : stance === "practical"
          ? "Worried the team runs out of time and demos something broken."
          : "Worried the decision drags on and hurts team morale.";

    members.push({
      name,
      supports,
      concerns,
      likelyStrength: ROLE_BY_STANCE[stance].strength,
      suggestedRole: ROLE_BY_STANCE[stance].role,
    });
  }

  if (members.length === 0) {
    members.push({
      name: "Team (names not detected)",
      supports: "No individual positions detected — add 'Name:' prefixes or fill the team members field.",
      concerns: "Positions inferred from overall tone only.",
      likelyStrength: "Mixed",
      suggestedRole: "Assign roles after the direction is confirmed",
    });
  }
  return members.slice(0, 6);
}

// ---------------------------------------------------------------------------
// Conflicts
// ---------------------------------------------------------------------------

function detectConflicts(
  members: TeamMember[],
  ideas: ProjectIdea[],
  raw: string,
  deadline?: string
): Conflict[] {
  const conflicts: Conflict[] = [];
  const visionaries = members.filter((m) => m.suggestedRole === "Pitch / demo lead").map((m) => m.name);
  const pragmatists = members.filter((m) => m.suggestedRole === "Product lead").map((m) => m.name);
  const both = [...visionaries, ...pragmatists];

  if (visionaries.length > 0 && pragmatists.length > 0) {
    conflicts.push({
      type: "vision",
      title: "Vision vs. shipping",
      description: "Part of the team optimizes for impact and memorability, the other part for a finished, working product.",
      between: both,
      severity: "high",
      resolution: "Anchor on one core promise, then attach exactly one 'wow' feature to a practical base.",
    });
    conflicts.push({
      type: "wow-factor",
      title: "Demo impact expectations differ",
      description: "Disagreement on how spectacular the demo must be to matter.",
      between: both,
      severity: "medium",
      resolution: "Design the demo script first; only build what appears on screen during the demo.",
    });
  }

  if (ideas.length >= 2) {
    conflicts.push({
      type: "scope",
      title: "Competing scopes",
      description: `${ideas.length} distinct directions were proposed with very different build sizes.`,
      between: ideas.map((i) => i.mainSupporter).filter(Boolean) as string[],
      severity: "high",
      resolution: "Commit to a single direction now; park the others as post-MVP experiments.",
    });
  }

  const riskiest = [...ideas].sort((a, b) => b.score.technicalRisk - a.score.technicalRisk)[0];
  if (riskiest && riskiest.score.technicalRisk >= 7) {
    conflicts.push({
      type: "feasibility",
      title: `Feasibility doubt around “${riskiest.name}”`,
      description: "The most ambitious option carries technical risk the team has not de-risked.",
      between: riskiest.mainSupporter ? [riskiest.mainSupporter] : [],
      severity: "medium",
      resolution: "Time-box a 2-hour spike on the riskiest piece before committing to it.",
    });
  }

  if (deadline || /deadline|due|hackathon|demo day|48 hours|7 days/i.test(raw)) {
    conflicts.push({
      type: "deadline",
      title: "Deadline pressure",
      description: deadline
        ? `A fixed deadline (${deadline}) rules out any direction that cannot demo end-to-end in time.`
        : "The discussion references a deadline that rules out slow-to-MVP directions.",
      between: [],
      severity: "high",
      resolution: "Cut scope until Day 5 is 'polish only'. If a feature can't be demoed, it doesn't exist.",
    });
  }

  if (conflicts.length === 0) {
    conflicts.push({
      type: "scope",
      title: "Low visible conflict",
      description: "No strong disagreement detected — the bigger risk is silent misalignment on scope.",
      between: [],
      severity: "low",
      resolution: "Write the MVP feature list together and get an explicit yes from every member.",
    });
  }
  return conflicts;
}

// ---------------------------------------------------------------------------
// Downstream artifacts (roadmap, roles, tasks, risks, pitch)
// ---------------------------------------------------------------------------

function buildRoadmap(target: string): RoadmapItem[] {
  return [
    { day: 1, title: "Scope & setup", focus: "Decide, don't build", deliverables: [`Lock the "${target}" MVP feature list`, "Repo, stack and task board set up", "Rough wireframe agreed"] },
    { day: 2, title: "Core UI", focus: "Skeleton first", deliverables: ["App shell, navigation and main screen", "Input flow working with fake data"] },
    { day: 3, title: "Core logic", focus: "The engine", deliverables: ["Main data model implemented", "Core feature works end-to-end with mock data"] },
    { day: 4, title: "Main feature", focus: "The demo moment", deliverables: ["The one feature the demo is built around", "Real data flowing through the happy path"] },
    { day: 5, title: "Polish & testing", focus: "Stability over features", deliverables: ["Empty/loading/error states", "Mobile layout pass", "Bug bash — freeze new features"] },
    { day: 6, title: "Demo preparation", focus: "Rehearse", deliverables: ["Demo dataset prepared", "2-minute demo script written and rehearsed twice"] },
    { day: 7, title: "Pitch & final fixes", focus: "Ship it", deliverables: ["Final pitch run-through", "Only fix demo-blocking bugs", "Deploy / package the build"] },
  ];
}

const ROLE_ORDER = [
  "Product lead",
  "Frontend developer",
  "Backend developer",
  "AI / prompt engineer",
  "Designer",
  "Pitch / demo lead",
];

function assignRoles(members: TeamMember[]): RoleAssignment[] {
  const real = members.filter((m) => !m.name.startsWith("Team ("));
  const names = real.map((m) => m.name);
  const n = names.length;

  const responsibilities: Record<string, string[]> = {
    "Product lead": ["Owns the MVP feature list and scope cuts", "Unblocks decisions fast"],
    "Frontend developer": ["App shell, screens and states", "Responsive pass on Day 5"],
    "Backend developer": ["Data model and core logic", "API / persistence for the happy path"],
    "AI / prompt engineer": ["AI or core-algorithm feature", "Fallback mode when the smart path fails"],
    Designer: ["Visual system, spacing, typography", "Demo screens look production-ready"],
    "Pitch / demo lead": ["Owns the demo script and rehearsals", "Tells the story: problem → solution → impact"],
  };

  const reasonFor = (role: string, member?: TeamMember) =>
    member
      ? `Matches ${member.name}'s detected strength: ${member.likelyStrength.toLowerCase()}.`
      : "Distributed to keep every role covered.";

  if (n === 0) {
    return ROLE_ORDER.map((role) => ({
      role,
      assignedTo: "Unassigned — add team member names",
      reason: "No names detected in the discussion.",
      responsibilities: responsibilities[role],
    }));
  }

  // Prefer detected inclinations, then round-robin the rest.
  const pick = (pref: string) => real.find((m) => m.suggestedRole === pref);
  const lead = pick("Product lead") ?? real[0];
  const pitcher = pick("Pitch / demo lead") ?? real[n - 1];

  return ROLE_ORDER.map((role, i) => {
    let member: TeamMember;
    if (role === "Product lead") member = lead;
    else if (role === "Pitch / demo lead") member = pitcher;
    else member = real[i % n];
    return {
      role,
      assignedTo: member.name + (n < 4 ? " (combined role)" : ""),
      reason: reasonFor(role, member),
      responsibilities: responsibilities[role],
    };
  });
}

function buildTasks(): TaskItem[] {
  const t = (id: number, title: string, area: TaskItem["area"], priority: TaskItem["priority"], day: number): TaskItem => ({
    id: `T-${String(id).padStart(2, "0")}`, title, area, priority, day,
  });
  return [
    t(1, "Set up repo, framework and CI basics", "setup", "P0", 1),
    t(2, "Define TypeScript types / data model", "setup", "P0", 1),
    t(3, "Create landing page with clear CTA", "frontend", "P1", 2),
    t(4, "Build input form with validation", "frontend", "P0", 2),
    t(5, "Implement core analyzer / engine function", "backend", "P0", 3),
    t(6, "Wire engine to UI with loading state", "frontend", "P0", 3),
    t(7, "Build results dashboard layout", "frontend", "P0", 4),
    t(8, "Implement the signature demo feature", "ai", "P0", 4),
    t(9, "Add export (copy / Markdown / JSON)", "backend", "P1", 5),
    t(10, "Add empty, loading and error states", "frontend", "P1", 5),
    t(11, "Polish responsive UI + dark mode", "design", "P1", 5),
    t(12, "Prepare realistic demo data", "demo", "P0", 6),
    t(13, "Write and rehearse pitch script", "demo", "P0", 6),
    t(14, "Final bug fixes and deploy", "setup", "P0", 7),
  ];
}

function buildRisks(topIdea: ProjectIdea, deadline?: string): RiskItem[] {
  return [
    {
      category: "scope", title: "Scope creep", level: "high",
      description: "New 'small' features keep getting added after the direction is chosen.",
      mitigation: "Freeze the MVP list on Day 1. Every addition must replace something.",
    },
    {
      category: "technical", title: "Riskiest component fails late",
      level: topIdea.score.technicalRisk >= 6 ? "high" : "medium",
      description: "The hardest technical piece is discovered to be infeasible mid-build.",
      mitigation: "Spike the riskiest piece first (Day 1–2) and keep a manual fallback.",
    },
    {
      category: "time", title: "Deadline compression", level: deadline ? "high" : "medium",
      description: "Integration and polish always take longer than planned.",
      mitigation: "Treat Day 5 as feature freeze. Days 6–7 are demo-only.",
    },
    {
      category: "team", title: "Unresolved disagreement resurfaces", level: "medium",
      description: "A member who 'lost' the decision disengages or relitigates it mid-sprint.",
      mitigation: "Record why the decision was made and give each member ownership of a visible part.",
    },
    {
      category: "demo", title: "Live demo failure", level: "medium",
      description: "Network, data or edge-case failures during the live presentation.",
      mitigation: "Demo on prepared local data; record a backup video of the happy path.",
    },
  ];
}

// ---------------------------------------------------------------------------
// Main entry
// ---------------------------------------------------------------------------

export function analyzeDiscussion(input: AnalysisInput): AnalysisResult {
  const raw = input.discussion.trim();
  const utterances = parseUtterances(raw);

  let detected = detectIdeas(utterances, raw);
  const tooThin = raw.length < 60 || detected.length === 0;
  if (tooThin) detected = fallbackIdeas(input.projectGoal);
  if (detected.length === 1) {
    detected.push({
      label: `${detected[0].label} — lean variant`,
      detail: "A stripped-down version of the same idea, cut to the smallest demoable core.",
      flavor: "practical",
    });
  }

  const ideas = detected.map(buildIdea).sort((a, b) => b.totalScore - a.totalScore);
  const providedNames = (input.teamMembers ?? []).filter(Boolean);
  const members = detectPositions(utterances, providedNames, ideas);
  const conflicts = detectConflicts(members, ideas, raw, input.deadline);

  const winner = ideas[0];
  const mostWow = [...ideas].sort((a, b) => b.score.wowFactor - a.score.wowFactor)[0];
  const runnerUp = mostWow.id !== winner.id ? mostWow : ideas[1];
  // A hybrid is worth proposing when a losing idea clearly beats the winner
  // on wow factor — i.e. the team is genuinely trading ambition for shipping.
  const hasRealSplit =
    runnerUp !== undefined && runnerUp.score.wowFactor - winner.score.wowFactor >= 2;

  const hybrid: HybridConcept | null = hasRealSplit
    ? {
        productName: buildHybridName(winner.name, runnerUp.name),
        oneLiner: `The shippable core of “${bestOf(winner, runnerUp, "feasibility").name}” with the single most impressive moment of “${bestOf(winner, runnerUp, "wowFactor").name}”.`,
        coreFeatures: [
          `Working end-to-end flow from “${bestOf(winner, runnerUp, "feasibility").name}”`,
          `One signature “wow” feature borrowed from “${bestOf(winner, runnerUp, "wowFactor").name}”`,
          "Polished results screen designed around the demo moment",
          "Export / share so judges can take the output home",
        ],
        whyBetter:
          "It keeps the finish-on-time guarantee of the practical option while stealing the memorability of the ambitious one — instead of forcing the team to give up either value.",
        avoid: [
          "Building both ideas in parallel",
          "Any feature that never appears in the 2-minute demo",
          "Custom infrastructure that mock data could replace",
        ],
      }
    : null;

  const recommendation = {
    kind: (hybrid ? "hybrid" : "single") as "hybrid" | "single",
    ideaName: hybrid ? hybrid.productName : winner.name,
    headline: hybrid
      ? `Build the hybrid: ${hybrid.productName}`
      : `Commit to “${winner.name}”`,
    reasoning: [
      `Highest weighted score (${winner.totalScore}/10) with feasibility and MVP speed weighted above raw wow factor.`,
      hybrid
        ? "The top two directions are close in value but strong on different axes — combining them captures both."
        : "It clearly outscores the alternatives on the axes that decide whether a demo exists at all.",
      "Team energy is preserved: every member's core motivation maps to a visible part of this direction.",
    ],
    tradeoffs: [
      `You give up some raw ambition: “${[...ideas].sort((a, b) => b.score.wowFactor - a.score.wowFactor)[0].name}” scores higher on wow factor alone (${[...ideas].sort((a, b) => b.score.wowFactor - a.score.wowFactor)[0].score.wowFactor}/10) but is slower to MVP.`,
      "The highest-wow option only wins if the team is confident it can be finished — an unfinished spectacular idea scores zero on demo day.",
    ],
    buildFirst: "The single end-to-end happy path: input → core engine → results screen.",
    ignoreForMvp: ["User accounts & auth", "Payments", "Multi-language support", "Admin panels", "Anything not visible in the demo"],
  };

  const target = recommendation.ideaName;

  return {
    generatedAt: new Date().toISOString(),
    mode: "mock",
    executiveSummary: buildSummary(members, ideas, conflicts, input),
    ideas,
    teamPositions: members,
    conflicts,
    recommendation,
    hybridConcept: hybrid,
    roadmap: buildRoadmap(target),
    roles: assignRoles(members),
    pitch: {
      problem: "Teams full of good ideas lose their best weeks to unstructured debate — decisions get made by volume, not by strategy.",
      solution: `${target}: one clear direction, chosen on explicit criteria, turned into a day-by-day execution plan the whole team agreed to.`,
      whyNow: "Short build cycles (hackathons, MVP sprints) punish indecision harder than ever — the winning teams are the ones that commit early and execute.",
      demo: "We paste a real, messy team discussion, hit Analyze, and walk through the detected ideas, the conflict map, the scored comparison and the final recommended plan.",
      impact: "The team leaves the meeting with a decision, a roadmap, owned roles and a pitch — in minutes instead of days.",
      closing: `Stop debating. Start building ${target}.`,
    },
    tasks: buildTasks(),
    risks: buildRisks(winner, input.deadline),
    finalDecision: {
      build: target,
      why: hybrid
        ? "It is the only direction that both finishes on time and keeps a memorable demo moment — the two things this team was actually fighting about."
        : `It has the best balance of feasibility (${winner.score.feasibility}/10), MVP speed (${winner.score.mvpSpeed}/10) and presentation value (${winner.score.presentationValue}/10) for this team and deadline.`,
      first: "Day 1: freeze the MVP feature list, set up the repo, and spike the riskiest technical piece.",
      ignore: recommendation.ignoreForMvp,
    },
  };
}

function bestOf(a: ProjectIdea, b: ProjectIdea, key: keyof IdeaScore): ProjectIdea {
  return a.score[key] >= b.score[key] ? a : b;
}

function buildHybridName(a: string, b: string): string {
  const trim = (t?: string) => {
    if (!t) return "";
    const w = t.length > 6 && t.endsWith("ing") ? t.slice(0, -3) : t;
    return capitalize(w);
  };
  const first = trim(meaningfulTokens(b)[0]); // wow idea's distinctive word first
  const second = trim(meaningfulTokens(a)[0]);
  const name = `${first}${second}`;
  return name.length > 3 && first !== second ? name : "Fusion Concept";
}

function buildSummary(
  members: TeamMember[],
  ideas: ProjectIdea[],
  conflicts: Conflict[],
  input: AnalysisInput
): string {
  const names = members.filter((m) => !m.name.startsWith("Team (")).map((m) => m.name);
  const who = names.length > 0 ? names.join(", ") : "The team";
  const goal = input.projectGoal ? ` around the goal “${input.projectGoal}”` : "";
  const dl = input.deadline ? ` with a deadline of ${input.deadline}` : "";
  const high = conflicts.filter((c) => c.severity === "high").length;
  return (
    `${who} discussed ${ideas.length} distinct project direction${ideas.length > 1 ? "s" : ""}${goal}${dl}. ` +
    `The core tension is between ambition and shippability: the most impressive option is the slowest to MVP, while the most practical one risks feeling ordinary. ` +
    `${high > 0 ? `${high} high-severity conflict${high > 1 ? "s" : ""} need${high === 1 ? "s" : ""} an explicit decision before any code is written. ` : ""}` +
    `Weighted scoring (feasibility and MVP speed above raw wow factor) points to “${ideas[0].name}” as the strongest base, with a clear path to fold in one standout feature for demo impact.`
  );
}
