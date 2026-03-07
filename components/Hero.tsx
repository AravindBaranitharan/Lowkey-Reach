import Image from "next/image";

const stats = [
  { label: "Reply uplift", value: "3.4x" },
  { label: "Time saved", value: "12h/w" },
  { label: "Sequences", value: "6.8k" },
  { label: "Positive intent", value: "72%" },
];

export default function Hero() {
  return (
    <section className="clay-anchor-offset grid items-center gap-8 lg:grid-cols-2 lg:gap-12" id="hero">
      <div className="space-y-7">
        <span className="inline-flex rounded-full bg-white/80 px-5 py-2 text-sm font-bold text-clay-accent shadow-clayCard">
          Beta live for founders and GTM teams
        </span>

        <h1 className="clay-heading max-w-2xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Outreach that feels <span className="clay-text-gradient">personal</span>, not spammy.
        </h1>

        <p className="max-w-2xl text-base font-medium leading-relaxed text-clay-muted sm:text-lg md:text-xl">
          Lowkey-Reach turns raw lead data into context-rich openers, human follow-ups,
          and measured campaign loops. You sound real. People reply.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="#pricing"
            className="clay-btn-primary inline-flex h-14 w-full items-center justify-center px-8 text-base font-bold sm:w-auto"
          >
            Start Free Trial
          </a>
          <a
            href="#features"
            className="clay-btn-secondary inline-flex h-14 w-full items-center justify-center px-8 text-base font-bold sm:w-auto"
          >
            See Product Tour
          </a>
        </div>

        <p className="text-sm font-bold text-clay-muted">No credit card required. Setup in under 10 minutes.</p>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="clay-card clay-card-hover flex flex-col items-center rounded-full px-3 py-5 text-center animate-clay-breathe"
            >
              <span className="clay-heading text-xl font-black text-clay-accent sm:text-2xl">
                {stat.value}
              </span>
              <span className="text-xs font-bold uppercase tracking-wide text-clay-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="clay-shell p-6 sm:p-8">
        <div className="clay-card overflow-hidden p-4 sm:p-6">
          <div className="rounded-[24px] bg-white p-3 shadow-clayCard">
            <Image
              src="/images/hero-workspace.svg"
              alt="Lowkey Reach dashboard preview"
              width={860}
              height={620}
              className="h-auto w-full rounded-[20px]"
              priority
            />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[20px] bg-white/85 p-4 text-center shadow-clayCard">
              <p className="clay-heading text-2xl font-black text-clay-accent">92%</p>
              <p className="text-xs font-bold uppercase tracking-wide text-clay-muted">Context match</p>
            </div>
            <div className="rounded-[20px] bg-white/85 p-4 text-center shadow-clayCard">
              <p className="clay-heading text-2xl font-black text-[#0ea5e9]">+31%</p>
              <p className="text-xs font-bold uppercase tracking-wide text-clay-muted">Open-rate lift</p>
            </div>
            <div className="rounded-[20px] bg-white/85 p-4 text-center shadow-clayCard">
              <p className="clay-heading text-2xl font-black text-[#10b981]">14m</p>
              <p className="text-xs font-bold uppercase tracking-wide text-clay-muted">Build sequence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
