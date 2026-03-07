const features = [
  {
    title: "Signal-first lead snapshots",
    body: "Pulls social context, hiring triggers, and product events into one outreach brief.",
    color: "from-[#60A5FA] to-[#2563EB]",
    span: "md:col-span-2",
  },
  {
    title: "Voice-safe AI drafting",
    body: "Every draft follows your writing tone and confidence boundaries for clean personalization.",
    color: "from-[#A78BFA] to-[#7C3AED]",
    span: "",
  },
  {
    title: "Sequence choreography",
    body: "Build touch patterns for email, LinkedIn, and follow-up timing from one view.",
    color: "from-[#F472B6] to-[#DB2777]",
    span: "",
  },
  {
    title: "Live scorecards",
    body: "Track open rate, positive replies, and intent tags by angle, persona, and channel.",
    color: "from-[#34D399] to-[#10B981]",
    span: "lg:col-span-2",
  },
  {
    title: "Team knowledge loops",
    body: "Winning messages are captured and reused so every rep improves every week.",
    color: "from-[#38BDF8] to-[#0EA5E9]",
    span: "",
  },
];

export default function FeatureGrid() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-clay-accent">Feature architecture</p>
        <h2 className="clay-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
          A modern outbound operating system in a clay-style bento experience.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className={`clay-card clay-card-hover p-7 ${feature.span}`}>
            <div
              className={`mb-5 h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.color} shadow-clayButton`}
            />
            <h3 className="clay-heading text-2xl font-extrabold tracking-tight">{feature.title}</h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-clay-muted">{feature.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

