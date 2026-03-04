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
    <section className="relative min-h-[78vh] flex items-center overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gold/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="container-main w-full py-16 md:py-20">
        <div className="grid md:grid-cols-[56%_44%] gap-10 md:gap-12 items-start">
          {/* Copy — left */}
          <div className="pt-4 md:pt-8">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2.5 px-4 py-2 bg-surface2 border border-border/60
                         rounded-full mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-slow" />
              <span className="text-xs text-secondary tracking-widest uppercase">
                Beta — Now Accepting Early Users
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-hero font-serif font-semibold text-primary mb-7 max-w-[14ch]"
            >
              Outreach that{" "}
              <span className="text-gradient-gold italic">doesn&apos;t</span>{" "}
              feel like outreach
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-body-lg text-secondary leading-relaxed mb-9 max-w-prose"
            >
              Lowkey-Reach crafts hyper-personalized messages your leads actually
              want to read. <span className="highlight-gold">3&times; more replies</span>,
              zero spam vibes.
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
                className="h-[52px] px-8 bg-gold text-bg text-[14px] font-semibold rounded-full
                           hover:bg-gold-dim transition-all duration-300 flex items-center gap-2.5 tracking-wide"
              >
                Start Free Trial
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="h-[48px] px-7 border border-border hover:border-secondary/30 text-secondary
                           hover:text-primary text-[14px] font-medium rounded-full transition-all duration-300
                           flex items-center tracking-wide"
              >
                See How It Works
              </a>
            </motion.div>

            <motion.p
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-6 text-xs text-muted tracking-wide"
            >
              No credit card required &middot; 14-day free trial &middot; Cancel anytime
            </motion.p>
          </div>

          {/* Mock card — right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative pt-4 md:pt-8"
          >
            {/* Glow behind card */}
            <div className="absolute inset-0 glow-radial scale-150 pointer-events-none" />

            <div className="relative rounded-card bg-surface1 border border-border/60 shadow-luxury-lg overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-5 py-3.5 bg-surface2/50 border-b border-border/40">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]/50" />
                </div>
                <div className="flex-1 mx-6">
                  <div className="h-5 bg-border/30 rounded max-w-[180px] mx-auto" />
                </div>
              </div>

              {/* Mock UI */}
              <div className="p-6 space-y-5">
                {/* Message compose */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                      <span className="text-gold text-xs font-serif font-bold">AI</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-primary">Draft Message</div>
                      <div className="text-xs text-muted">Personalized for Sarah Chen</div>
                    </div>
                    <div className="px-3 py-1 bg-gold/10 border border-gold/15 rounded-full text-xs font-medium text-gold">
                      98% match
                    </div>
                  </div>

                  <div className="bg-surface2/80 rounded-2xl p-4 text-sm text-secondary leading-relaxed border border-border/30">
                    <p>Hey Sarah — loved your thread on community-led growth at Series A startups. We&apos;re building something adjacent and I think you&apos;d dig it...</p>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Open Rate", value: "67%", accent: "text-gold" },
                    { label: "Reply Rate", value: "34%", accent: "text-blue" },
                    { label: "Meetings", value: "12", accent: "text-primary" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-3 rounded-xl bg-surface2/60 border border-border/20"
                    >
                      <div className={`text-lg font-bold ${stat.accent}`}>
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-muted mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Action bar */}
                <div className="flex gap-2.5">
                  <button className="flex-1 h-[44px] bg-gold text-bg text-sm font-semibold rounded-xl">
                    Send Sequence &rarr;
                  </button>
                  <button className="px-5 h-[44px] border border-border text-secondary text-sm rounded-xl hover:border-border/80 transition-colors">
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
