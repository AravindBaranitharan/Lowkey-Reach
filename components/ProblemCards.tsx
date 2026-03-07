const problems = [
  {
    title: "Generic intros",
    description: "Prospects can smell mass automation in 2 lines. Response quality drops instantly.",
    tone: "from-[#F59E0B] to-[#DB2777]",
  },
  {
    title: "Context switching",
    description: "Reps jump between CRM, docs, LinkedIn, and notes. Messaging speed collapses.",
    tone: "from-[#0EA5E9] to-[#7C3AED]",
  },
  {
    title: "No feedback loop",
    description: "Teams send campaigns without learning which angles actually generate meetings.",
    tone: "from-[#10B981] to-[#0EA5E9]",
  },
];

export default function ProblemCards() {
  return (
    <section className="space-y-7">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-clay-accent">The problem</p>
        <h2 className="clay-heading mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
          Outreach is broken. <span className="clay-text-gradient">You know it.</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {problems.map((problem) => (
          <article key={problem.title} className="clay-card clay-card-hover p-7">
            <div
              className={`mb-5 h-12 w-12 rounded-2xl bg-gradient-to-br ${problem.tone} shadow-clayButton`}
            />
            <h3 className="clay-heading text-2xl font-extrabold tracking-tight">{problem.title}</h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-clay-muted">
              {problem.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

