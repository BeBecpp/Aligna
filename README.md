# Aligna

**Turn team chaos into a clear project direction.**

Aligna is an AI decision workspace for teams. Paste a messy team discussion — a Discord chat, meeting notes, a brainstorm dump — and Aligna detects the project ideas, maps the conflicts, scores every direction on eight weighted criteria, and turns the decision into an execution plan: MVP roadmap, role assignment, task breakdown, risk analysis and a pitch script.

It is not a summarizer. It is a decision engine.

---

## Features

- **Idea detection** — extracts distinct project directions from raw discussion text, with main supporters, strengths, weaknesses and best use cases.
- **Team member positions** — who supports what, what they're worried about, and their likely strength.
- **Conflict map** — vision, scope, feasibility, deadline and wow-factor conflicts with severity and a concrete resolution for each.
- **Comparison table & score cards** — every idea scored 1–10 on feasibility, wow factor, MVP speed, technical risk, presentation value, long-term potential, monetization and team fit.
- **Honest weighted scoring** — feasibility and MVP speed are weighted *above* raw wow factor. An unfinished spectacular idea scores zero on demo day; the tradeoffs are stated explicitly.
- **Recommended direction & hybrid concept** — a single winner, or a hybrid combining the shippable core of one idea with the signature moment of another.
- **7-day MVP roadmap** — realistic day-by-day plan from scope-freeze to pitch.
- **Team role assignment** — six roles mapped to detected strengths, combined realistically for small teams.
- **Pitch script** — problem → solution → why now → demo → impact → closing.
- **GitHub-style task breakdown** — 14 prioritized tasks (P0/P1) mapped to roadmap days.
- **Risk analysis** — scope, technical, time, team and demo risks with mitigations.
- **Export** — copy the full report, download as Markdown or JSON.
- **Dark mode by default**, light mode supported, fully responsive.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript (strict)
- Tailwind CSS
- shadcn/ui-style component primitives (no external UI dependency)
- `lucide-react` icons
- Zero paid services — Mock AI mode works fully offline

## Installation & running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). That's it — no API key, no database, no environment setup required.

Production build:

```bash
npm run build && npm start
```

## How Mock AI mode works

By default, `AI_API_KEY` is unset and the app runs the **local mock analyzer** (`lib/analyzer/mockAnalyzer.ts`):

1. **Speaker parsing** — `Name: message` lines become utterances per team member.
2. **Idea detection** — sentences containing build/product keywords are clustered into candidate ideas; each is classified as *visionary*, *practical* or *neutral* based on preference language ("impressive", "realistic", "deadline", …).
3. **Position & conflict detection** — disagreement and uncertainty language maps members to stances, which generates the conflict map.
4. **Deterministic scoring** — each idea gets a score profile from its flavor plus a stable hash-based jitter, so the same input always produces the same report.
5. **Plan generation** — recommendation, hybrid concept, roadmap, roles, tasks, risks and pitch are derived from the winning direction.

If the input is too short or unclear, the analyzer still returns a useful fallback analysis (an ambitious vs. practical pair built around your project goal).

The API route (`app/api/analyze/route.ts`) validates input and returns typed `AnalysisResult` JSON, so the frontend never knows which mode produced the data.

## Adding a real AI API later

1. Copy `.env.example` to `.env.local` and set your key:

   ```
   AI_API_KEY=your-key-here
   ```

2. Open `lib/analyzer/index.ts` and implement `analyzeWithAI()` — a commented request skeleton (Anthropic Messages API shape) is already there. Return data matching the `AnalysisResult` type in `types/analysis.ts` and the entire UI, export and dashboard keep working unchanged.

Until you implement it, AI mode safely falls back to the mock analyzer so the app never breaks.

## Folder structure

```
aligna/
├── app/
│   ├── api/analyze/route.ts      # POST endpoint: validation + analyzer dispatch
│   ├── globals.css               # Theme tokens (dark default + light), base styles
│   ├── layout.tsx                # Fonts, metadata, theme bootstrap
│   └── page.tsx                  # View state machine: home → loading → results
├── components/
│   ├── ui/                       # Button, Card, Badge, ScoreBar primitives
│   ├── layout/                   # AppShell, Navbar, ThemeToggle
│   ├── home/                     # HeroSection, FeatureCards, HowItWorks, AiModeSection
│   ├── analysis/                 # DiscussionInput, AnalyzeButton, Loading/Empty/Error states
│   └── results/                  # ResultsDashboard + all report cards
├── lib/
│   ├── analyzer/                 # mockAnalyzer.ts (heuristics) + index.ts (mode switch)
│   ├── export/                   # markdown.ts, download.ts (copy / .md / .json)
│   └── utils.ts                  # cn() helper
├── types/analysis.ts             # Full typed data model (AnalysisResult etc.)
├── data/sampleDiscussion.ts      # Realistic 3-person sample conversation
└── README.md
```

## Demo script (~3 minutes)

1. **The problem** — "Every team has this meeting: three people, three ideas, zero decisions. One wants the impressive project, one wants the realistic one, one just wants it settled fairly."
2. **Paste the chaos** — click **Load Sample Discussion** (a real-feeling 3-person debate loads, with names, goal and deadline pre-filled).
3. **Analyze** — click **Analyze Discussion**; the pipeline runs: reading discussion → detecting ideas → mapping conflicts → scoring → roadmap → recommendation.
4. **Show the conflict map and scores** — point at the vision-vs-shipping conflict and the comparison table: "notice technical risk is inverted, and feasibility outweighs wow factor."
5. **Show the recommended direction** — the hybrid concept: shippable core + one signature wow feature, with tradeoffs stated honestly.
6. **Show execution** — 7-day roadmap, role assignment matched to detected strengths, GitHub-style tasks.
7. **Export** — copy the report or download Markdown/JSON: "the team leaves the meeting with a decision and a plan."

## Future improvements

- Real LLM analysis via `AI_API_KEY` (skeleton included)
- Discord / Slack import integrations
- Multi-discussion history with local persistence
- Team voting layer on top of the recommendation
- Shareable report links
- Mongolian (and other) UI localization

---

Built as a production-grade MVP: typed end-to-end, mock-first, demo-ready.
