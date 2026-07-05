const STEPS = [
  { n: "1", title: "Paste the chaos", text: "Discord chat, meeting notes, brainstorm dump — raw text is fine. Optionally add names, goal and deadline." },
  { n: "2", title: "Analyze", text: "Aligna detects ideas and positions, maps conflicts, and scores every direction on eight weighted criteria." },
  { n: "3", title: "Decide & execute", text: "Get a recommended direction, hybrid concept, 7-day roadmap, roles, tasks, risks and a pitch script." },
];

const USE_CASES = ["Hackathon teams", "Student dev teams", "Startup founders", "Small product teams", "Project groups stuck between ideas"];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-line bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="label-eyebrow text-center">How it works</p>
        <h2 className="mt-2 text-center font-display text-2xl font-bold tracking-tight sm:text-3xl">
          From debate to decision in three steps
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="relative pl-12">
              <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-sm font-semibold text-accent">
                {s.n}
              </span>
              <h3 className="font-display text-[15px] font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-sm text-faint">Built for:</span>
          {USE_CASES.map((u) => (
            <span key={u} className="rounded-full border border-line bg-raised px-3 py-1 text-xs text-muted">
              {u}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
