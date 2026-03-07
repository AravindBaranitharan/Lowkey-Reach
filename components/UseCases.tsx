const personas = [
  {
    title: "Founder-led sales",
    detail: "Send warm intros to investors, design partners, and early customers without sounding robotic.",
    gradient: "from-[#0EA5E9] to-[#2563EB]",
  },
  {
    title: "Agency outreach",
    detail: "Personalize at scale for pipeline while preserving account-specific hooks and proof snippets.",
    gradient: "from-[#A78BFA] to-[#7C3AED]",
  },
  {
    title: "B2B SaaS SDR teams",
    detail: "Ship repeatable campaigns with clear sequencing, QA, and fast feedback on message angles.",
    gradient: "from-[#F472B6] to-[#DB2777]",
  },
  {
    title: "Creator partnerships",
    detail: "Build collaborative outreach that mirrors each creator's style, audience, and partnership intent.",
    gradient: "from-[#34D399] to-[#10B981]",
  },
];

export default function UseCases() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-clay-accent">Use cases</p>
        <h2 className="clay-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
          Designed for teams where outreach quality directly impacts revenue.
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {personas.map((persona) => (
          <article key={persona.title} className="clay-card clay-card-hover p-7">
            <div
              className={`mb-5 h-12 w-12 rounded-2xl bg-gradient-to-br ${persona.gradient} shadow-clayButton`}
            />
            <h3 className="clay-heading text-2xl font-extrabold tracking-tight">{persona.title}</h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-clay-muted">{persona.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

