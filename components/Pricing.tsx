const plans = [
  {
    name: "Starter",
    price: "$39",
    subtitle: "Solo founders",
    features: ["300 enriched leads", "5 active sequences", "Core analytics"],
    popular: false,
  },
  {
    name: "Growth",
    price: "$99",
    subtitle: "Small GTM teams",
    features: ["2,500 enriched leads", "Unlimited sequences", "Voice locking + QA"],
    popular: true,
  },
  {
    name: "Scale",
    price: "Custom",
    subtitle: "Outbound orgs",
    features: ["Custom data pipelines", "Workflow approvals", "Dedicated success partner"],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="clay-anchor-offset space-y-8" id="pricing">
      <div className="text-center">
        <p className="clay-kicker">Pricing</p>
        <h2 className="clay-heading mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
          Flexible plans for every outreach stage.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative clay-card clay-card-hover p-8 ${plan.popular ? "ring-2 ring-[#7c3aed]/20 md:scale-[1.06]" : ""}`}
          >
            {plan.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] px-4 py-1 text-xs font-black uppercase tracking-widest text-white shadow-clayButton">
                Most popular
              </span>
            )}

            <p className="text-sm font-bold uppercase tracking-widest text-clay-muted">{plan.subtitle}</p>
            <h3 className="clay-heading mt-2 text-3xl font-black tracking-tight">{plan.name}</h3>
            <p className="clay-heading mt-4 text-5xl font-black text-clay-accent">{plan.price}</p>
            <p className="mt-1 text-sm font-bold uppercase tracking-wider text-clay-muted">
              {plan.price === "Custom" ? "for enterprise needs" : "per workspace / month"}
            </p>

            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="clay-card flex items-center gap-3 rounded-[20px] px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-[#10B981]" />
                  <span className="text-sm font-bold text-clay-muted">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="clay-btn-primary mt-7 h-14 w-full text-sm font-bold tracking-wide">
              Choose {plan.name}
            </button>
          </article>
        ))}
      </div>

      <p className="text-center text-sm font-bold text-clay-muted">
        Annual plans available with 2 months free for early teams.
      </p>
    </section>
  );
}
