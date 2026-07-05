import { Card, CardBody } from "@/components/ui/Card";
import { GitMerge, Lightbulb, ListChecks, Scale, ShieldAlert, Users } from "lucide-react";

const FEATURES = [
  { icon: Lightbulb, title: "Idea detection", text: "Extracts every project direction hiding inside the discussion — with supporters, strengths and weaknesses." },
  { icon: GitMerge, title: "Conflict map", text: "Names the real disagreements: vision vs. scope, ambition vs. deadline, wow factor vs. feasibility." },
  { icon: Scale, title: "Weighted scoring", text: "Scores every idea on eight axes. Feasibility and MVP speed weigh more than raw wow factor — on purpose." },
  { icon: Users, title: "Role assignment", text: "Maps each member's detected strengths to concrete roles, combining roles for small teams." },
  { icon: ListChecks, title: "Execution plan", text: "A 7-day MVP roadmap and GitHub-style task breakdown, ready to paste into your tracker." },
  { icon: ShieldAlert, title: "Risk analysis", text: "Scope, technical, time, team and demo risks — each with a concrete mitigation." },
];

export function FeatureCards() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="label-eyebrow text-center">What Aligna does</p>
      <h2 className="mt-2 text-center font-display text-2xl font-bold tracking-tight sm:text-3xl">
        Not a summarizer. A decision engine.
      </h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <Card key={f.title} className="transition-colors hover:border-faint">
            <CardBody>
              <f.icon size={18} className="text-accent" />
              <h3 className="mt-3 font-display text-[15px] font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
            </CardBody>
          </Card>
        ))}
      </div>
    </section>
  );
}
