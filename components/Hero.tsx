"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-[82vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-[46%] h-[680px] w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.04] blur-[120px]" />
      </div>

      <div className="container-main w-full py-14 md:py-20 lg:py-24">
        <div className="grid items-start gap-10 md:grid-cols-[57%_43%] md:gap-12 lg:gap-14">
          <div className="pt-3 md:pt-7">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-gold/20 bg-surface2 px-4 py-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-slow" />
              <span className="text-[11px] uppercase tracking-[0.16em] text-secondary">
                Beta - now accepting early users
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-7 max-w-[13ch] font-serif text-hero font-semibold text-primary"
            >
              Outreach with a
              <span className="ml-2 text-gradient-gold italic">classic soul.</span>
              <br />
              Built for modern reply rates.
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-10 max-w-prose text-body-lg leading-relaxed text-secondary"
            >
              Lowkey-Reach crafts context-rich outbound messages that sound handcrafted, then runs
              measured follow-ups that feel human. <span className="highlight-gold">Higher replies.</span> No spam tone.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4"
            >
              <a
                href="#pricing"
                className="flex h-[52px] items-center gap-2.5 rounded-full bg-gold px-8 text-[13px] font-semibold uppercase tracking-[0.08em] text-bg transition-all duration-300 hover:bg-gold-dim"
              >
                Start Free Trial
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="flex h-[48px] items-center rounded-full border border-border px-7 text-[13px] font-medium uppercase tracking-[0.08em] text-secondary transition-all duration-300 hover:border-secondary/40 hover:text-primary"
              >
                See How It Works
              </a>
            </motion.div>

            <motion.p
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-6 text-xs tracking-wide text-muted"
            >
              No credit card required. 14-day trial. Cancel anytime.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative pt-2 md:pt-7"
          >
            <div className="pointer-events-none absolute inset-0 scale-[1.2] glow-radial" />

            <div className="relative ml-auto w-full max-w-[560px] overflow-hidden rounded-card border border-border/70 bg-surface1 shadow-luxury-lg">
              <div className="flex items-center gap-2 border-b border-border/40 bg-surface2/60 px-5 py-4">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/55" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/55" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#28C840]/55" />
                </div>
                <p className="ml-3 text-xs uppercase tracking-[0.13em] text-muted">Campaign Console</p>
                <span className="ml-auto rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-gold">
                  98% tone match
                </span>
              </div>

              <div className="space-y-5 p-6 md:p-7">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/20 bg-gold/10">
                      <span className="font-serif text-xs font-bold text-gold">AI</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-primary">Draft Message</div>
                      <div className="text-xs text-muted">Personalized for Sarah Chen</div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border/35 bg-surface2/75 p-4 text-sm leading-relaxed text-secondary">
                    Hey Sarah - loved your thread on community-led growth at Series A startups. We are building something adjacent and I think your audience would connect with it.
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Open", value: "67%", accent: "text-gold" },
                    { label: "Reply", value: "34%", accent: "text-blue" },
                    { label: "Meetings", value: "12", accent: "text-primary" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-border/25 bg-surface2/65 p-3.5 text-center">
                      <div className={`text-lg font-bold ${stat.accent}`}>{stat.value}</div>
                      <div className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-muted">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2.5">
                  <button className="h-[44px] flex-1 rounded-xl bg-gold text-sm font-semibold tracking-wide text-bg">
                    Launch Sequence
                  </button>
                  <button className="h-[44px] rounded-xl border border-border px-5 text-sm text-secondary transition-colors hover:border-secondary/40 hover:text-primary">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
