const steps = [
  {
    id: "01",
    title: "Import leads and context",
    text: "Bring your CSV, CRM list, or handpicked prospects. Lowkey-Reach enriches each profile with high-signal context.",
    color: "from-[#60A5FA] to-[#2563EB]",
  },
  {
    id: "02",
    title: "Generate and approve sequence",
    text: "Create opening lines, follow-ups, and channel pacing. Keep your voice consistent with quick approval workflows.",
    color: "from-[#A78BFA] to-[#7C3AED]",
  },
  {
    id: "03",
    title: "Ship, measure, iterate",
    text: "Watch intent signals and positive reply rates. Winning patterns become reusable team playbooks.",
    color: "from-[#F472B6] to-[#DB2777]",
  },
];

export default function HowItWorks() {
  return (
    <section className="space-y-7">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-clay-accent">How it works</p>
        <h2 className="clay-heading mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
          Three simple steps to meaningful outbound.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.id} className="group clay-card clay-card-hover p-7">
            <div
              className={`mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${step.color} text-xl font-black text-white shadow-clayButton transition-transform duration-300 group-hover:scale-110`}
            >
              {step.id}
            </div>
            <h3 className="clay-heading text-2xl font-extrabold tracking-tight">{step.title}</h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-clay-muted">{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

