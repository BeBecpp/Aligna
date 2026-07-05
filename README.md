# Aligna

<p align="center">
  <strong>Turn team chaos into a clear project direction.</strong>
</p>

<p align="center">
  Aligna is an AI decision workspace that turns messy team discussions, Discord chats, meeting notes, and project debates into structured decisions, MVP roadmaps, role assignments, and pitch-ready strategy.
</p>

<p align="center">
  <a href="https://github.com/BeBecpp/Aligna"><strong>GitHub</strong></a>
  ·
  <a href="#demo-flow"><strong>Demo Flow</strong></a>
  ·
  <a href="#getting-started"><strong>Getting Started</strong></a>
  ·
  <a href="#architecture"><strong>Architecture</strong></a>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss&logoColor=white" />
  <img alt="Status" src="https://img.shields.io/badge/status-MVP-orange" />
</p>

---

## Overview

Every team has messy project discussions: one person wants the most impressive idea, another wants something realistic, and someone else just wants the team to decide fairly.

**Aligna turns that chaos into a decision.**

Instead of only summarizing a conversation, Aligna analyzes raw team discussion text and produces a complete decision report:

- detected project ideas
- each member's position
- conflict map
- weighted idea scores
- recommended direction
- hybrid concept
- 7-day MVP roadmap
- role assignment
- pitch script
- GitHub-style task breakdown
- risk analysis
- exportable report

It is built as a polished, demo-ready AI SaaS MVP with a local mock analyzer, so it works without an API key or paid service.

---

## Product Positioning

> **Aligna is not a chatbot. It is a decision engine for teams.**

Most AI tools summarize text. Aligna goes further by helping a team choose what to build and how to execute it.

| Problem | Aligna's answer |
| --- | --- |
| Too many project ideas | Detects and separates each idea |
| Team members disagree | Maps conflicts and tradeoffs |
| Big ideas feel exciting but risky | Scores feasibility, MVP speed, risk, and demo value |
| No clear direction | Recommends the strongest path |
| No execution plan | Generates roadmap, roles, tasks, and pitch |

---

## Key Features

### Discussion Analysis

Paste a raw team discussion, Discord chat, meeting note, or brainstorming dump. Aligna parses the conversation and extracts structured insights.

### Idea Detection

Each detected idea includes:

- idea name
- description
- main supporter
- strengths
- weaknesses
- best use case
- weighted score

### Team Member Positions

Aligna identifies what each person appears to support, what they are worried about, and what role they may be best suited for.

### Conflict Map

The app maps disagreements across five conflict types:

- vision
- scope
- feasibility
- deadline
- wow factor

Each conflict includes a severity level and a concrete resolution.

### Weighted Scoring

Ideas are scored from 1 to 10 across eight categories:

- feasibility
- wow factor
- MVP speed
- technical risk
- presentation value
- long-term potential
- monetization potential
- team fit

The final recommendation does **not** blindly choose the highest wow-factor idea. Aligna balances ambition with execution reality.

### Execution Plan

The result dashboard generates:

- recommended direction
- best hybrid concept
- 7-day MVP roadmap
- role assignment
- pitch script
- GitHub-style task breakdown
- risk analysis
- final decision

### Export

Users can export the generated report as:

- copied text
- Markdown file
- JSON file

---

## Demo Flow

```mermaid
flowchart TD
    A[Open Aligna] --> B[Paste messy team discussion]
    B --> C[Optional: add team members, goal, deadline, skill level]
    C --> D[Click Analyze Discussion]
    D --> E[Analyzer processes discussion]
    E --> F[Results Dashboard]
    F --> G[Review conflicts and scores]
    F --> H[Review recommended direction]
    F --> I[Review MVP roadmap and roles]
    F --> J[Export Markdown or JSON]
```

### 3-Minute Pitch Script

1. **Problem**  
   Teams often have strong ideas but weak decision-making. Discussions become messy, emotional, and hard to turn into execution.

2. **Solution**  
   Aligna analyzes the discussion and turns it into a structured decision report.

3. **Demo**  
   Paste a sample team debate, click **Analyze Discussion**, then show the conflict map, scores, recommendation, roadmap, and role assignment.

4. **Impact**  
   The team leaves the meeting with a clear decision, not another vague discussion.

5. **Closing**  
   Aligna turns scattered ideas into a launch-ready plan.

---

## Screens and User Flow

```mermaid
stateDiagram-v2
    [*] --> Home
    Home --> Loading: Analyze Discussion
    Home --> Home: Load Sample Discussion
    Loading --> Results: Analysis Success
    Loading --> Error: Analysis Failed
    Error --> Home: Retry
    Results --> Home: New Analysis
```

### Main Sections

- **Hero Section** — product positioning and primary CTA
- **Discussion Input** — textarea, optional metadata, sample loader
- **Loading State** — staged AI pipeline messages
- **Results Dashboard** — full structured decision report
- **AI Mode Section** — explains mock mode and future API integration

---

## Architecture

Aligna uses the Next.js App Router with a typed API route and a local analyzer layer.

```mermaid
flowchart LR
    UI[React UI Components] --> Page[app/page.tsx]
    Page --> API[POST /api/analyze]
    API --> Router[runAnalysis]
    Router --> Mock[Local Mock Analyzer]
    Router -. future .-> AI[Real AI Provider]
    Mock --> Result[AnalysisResult JSON]
    AI -.-> Result
    Result --> Dashboard[Results Dashboard]
    Dashboard --> Export[Markdown / JSON Export]
```

### Current Mode

By default, Aligna runs in **mock AI mode**.

That means:

- no API key required
- no database required
- no paid service required
- deterministic demo output
- works locally after installation

### Future AI Mode

If `AI_API_KEY` is set, the app is prepared to route analysis through a future real AI provider integration. The UI and data model are already structured for this.

---

## Data Schema

The central response type is `AnalysisResult`.

```mermaid
classDiagram
    class AnalysisInput {
      string discussion
      string[] teamMembers
      string projectGoal
      string deadline
      SkillLevel skillLevel
    }

    class AnalysisResult {
      string generatedAt
      string mode
      string executiveSummary
      ProjectIdea[] ideas
      TeamMember[] teamPositions
      Conflict[] conflicts
      Recommendation recommendation
      HybridConcept hybridConcept
      RoadmapItem[] roadmap
      RoleAssignment[] roles
      PitchScript pitch
      TaskItem[] tasks
      RiskItem[] risks
      FinalDecision finalDecision
    }

    class ProjectIdea {
      string id
      string name
      string description
      string mainSupporter
      string[] strengths
      string[] weaknesses
      string bestUseCase
      IdeaScore score
      number totalScore
    }

    class IdeaScore {
      number feasibility
      number wowFactor
      number mvpSpeed
      number technicalRisk
      number presentationValue
      number longTermPotential
      number monetizationPotential
      number teamFit
    }

    class TeamMember {
      string name
      string supports
      string concerns
      string likelyStrength
      string suggestedRole
    }

    class Conflict {
      string type
      string title
      string description
      string[] between
      string severity
      string resolution
    }

    AnalysisInput --> AnalysisResult
    AnalysisResult --> ProjectIdea
    ProjectIdea --> IdeaScore
    AnalysisResult --> TeamMember
    AnalysisResult --> Conflict
```

---

## API

### `POST /api/analyze`

Analyzes a team discussion and returns a structured decision report.

#### Request Body

```json
{
  "discussion": "Alex: I think we should build something visually impressive...",
  "teamMembers": ["Alex", "Mina", "Jay"],
  "projectGoal": "Choose the best hackathon project",
  "deadline": "7 days",
  "skillLevel": "mixed"
}
```

#### Success Response

```json
{
  "generatedAt": "2026-07-05T00:00:00.000Z",
  "mode": "mock",
  "executiveSummary": "The team is choosing between ambitious and practical project directions...",
  "ideas": [],
  "teamPositions": [],
  "conflicts": [],
  "recommendation": {},
  "roadmap": [],
  "roles": [],
  "tasks": [],
  "risks": [],
  "finalDecision": {}
}
```

#### Validation Error

```json
{
  "error": "Paste a team discussion before analyzing."
}
```

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Pattern | shadcn/ui-style local components |
| Icons | lucide-react |
| Analyzer | Local TypeScript mock analyzer |
| Export | Markdown and JSON download utilities |
| Deployment | Vercel-ready |

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/BeBecpp/Aligna.git
cd Aligna
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run Next.js lint command
```

---

## Environment Variables

Aligna works without environment variables in mock mode.

For future AI integration, create `.env.local`:

```env
AI_API_KEY=your_api_key_here
```

The current implementation safely falls back to the mock analyzer until the real AI provider call is implemented.

---

## Folder Structure

```txt
aligna/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── analysis/
│   │   ├── AnalyzeButton.tsx
│   │   ├── DiscussionInput.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   └── LoadingState.tsx
│   ├── home/
│   │   ├── AiModeSection.tsx
│   │   ├── FeatureCards.tsx
│   │   ├── HeroSection.tsx
│   │   └── HowItWorks.tsx
│   ├── layout/
│   │   ├── AppShell.tsx
│   │   ├── Navbar.tsx
│   │   └── ThemeToggle.tsx
│   ├── results/
│   │   ├── ComparisonTable.tsx
│   │   ├── ConflictMap.tsx
│   │   ├── ExecutiveSummaryCard.tsx
│   │   ├── ExportButtons.tsx
│   │   ├── HybridConceptCard.tsx
│   │   ├── IdeaCard.tsx
│   │   ├── PitchScriptCard.tsx
│   │   ├── RecommendationCard.tsx
│   │   ├── ResultsDashboard.tsx
│   │   ├── RiskAnalysisCard.tsx
│   │   ├── RoadmapTimeline.tsx
│   │   ├── RoleAssignmentCard.tsx
│   │   ├── ScoreCard.tsx
│   │   ├── TaskList.tsx
│   │   └── TeamPositionCard.tsx
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       └── ScoreBar.tsx
├── data/
│   └── sampleDiscussion.ts
├── lib/
│   ├── analyzer/
│   │   ├── index.ts
│   │   └── mockAnalyzer.ts
│   ├── export/
│   │   ├── download.ts
│   │   └── markdown.ts
│   └── utils.ts
├── types/
│   └── analysis.ts
├── .env.example
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## Analyzer Pipeline

```mermaid
flowchart TD
    A[Raw discussion input] --> B[Parse speakers and messages]
    B --> C[Detect project ideas]
    C --> D[Classify idea style]
    D --> E[Detect team positions]
    E --> F[Map conflicts]
    F --> G[Generate weighted scores]
    G --> H[Choose recommendation]
    H --> I[Build hybrid concept]
    I --> J[Generate roadmap, roles, tasks, risks, pitch]
    J --> K[Return AnalysisResult]
```

The mock analyzer is deterministic. The same input should produce stable results, which is useful for demos and testing.

---

## Deployment

### Deploy to Vercel

1. Push the repository to GitHub.
2. Open Vercel.
3. Click **Add New Project**.
4. Import `BeBecpp/Aligna`.
5. Keep the default Next.js settings.
6. Click **Deploy**.

Recommended settings:

| Setting | Value |
| --- | --- |
| Framework Preset | Next.js |
| Build Command | `npm run build` |
| Install Command | `npm install` |
| Output Directory | Default |

No environment variables are required for the mock MVP.

---

## Production Roadmap

### Phase 1 — MVP Polish

- Add screenshots to README
- Improve mobile dashboard spacing
- Add local history for previous analyses
- Add better empty states
- Add report share link mockup

### Phase 2 — Real AI Integration

- Implement provider call in `lib/analyzer/index.ts`
- Validate AI output against `AnalysisResult`
- Add retry and timeout handling
- Add usage limits
- Add safer prompt formatting

### Phase 3 — Team Workspace

- User authentication
- Saved workspaces
- Team invite links
- Discussion history
- Voting and decision approval

### Phase 4 — Integrations

- Discord import
- Slack import
- GitHub issue creation
- Linear task export
- Notion report export

---

## Suggested GitHub Repository Description

```txt
AI decision workspace for turning messy team discussions into clear project direction, MVP plans, role assignments, and pitch-ready strategy.
```

## Suggested GitHub Topics

```txt
ai
nextjs
typescript
tailwindcss
saas
hackathon
team-collaboration
decision-support
mvp-planning
productivity
vercel
```

---

## License

This project is currently private / unlicensed unless you add a license file.

For a public portfolio project, consider adding the MIT License.

---

## Author

Built by **BeBe / Nero_404**.

GitHub: [@BeBecpp](https://github.com/BeBecpp)

---

<p align="center">
  <strong>Aligna — from scattered ideas to a launch-ready plan.</strong>
</p>
