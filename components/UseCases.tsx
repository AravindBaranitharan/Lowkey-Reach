"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const segments = [
  {
    id: "founder",
    label: "Founders",
    before: [
      "Spending 2+ hours daily on manual LinkedIn outreach",
      "Getting 1-2% reply rates on cold emails",
      "No systematic follow-up process",
      "Losing deals to faster competitors",
    ],
    after: [
      "Launch a 500-person campaign in 15 minutes",
      "34% average reply rate with AI personalization",
      "Automated multi-touch sequences that feel human",
      "Book 3-5× more meetings per week",
    ],
  },
  {
    id: "creator",
    label: "Creators",
    before: [
      "DMing brands one by one on Instagram",
      "Generic pitch decks that all look the same",
      "No tracking on who opened your proposals",
      "Missing sponsorship opportunities",
    ],
    after: [
      "Personalized brand pitches referencing their latest campaign",
      "AI tailors your media kit talking points per brand",
      "See exactly who's interested before following up",
      "Land 2-4× more brand deals monthly",
    ],
  },
  {
    id: "agency",
    label: "Agencies",
    before: [
      "SDRs burning out on repetitive prospecting",
      "Inconsistent messaging across the team",
      "High cost per qualified meeting",
      "Scaling means hiring more people",
    ],
    after: [
      "One SDR does the work of five with AI assistance",
      "Brand-consistent voice across all outreach",
      "60% lower cost per qualified meeting",
      "Scale outreach without scaling headcount",
    ],
  },
];

export default function UseCases() {
  const [active, setActive] = useState("founder");
  const segment = segments.find((s) => s.id === active)!;

  return (
    <section className="section-padding bg-surface1/40">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-[11px] text-gold uppercase tracking-[0.2em] mb-4 font-medium">
            Use Cases
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            Built for <span className="italic text-gradient-gold">your</span> workflow
          </h2>
        </motion.div>

        {/* Switcher */}
        <div className="flex gap-2 justify-center mb-10">
          {segments.map((seg) => (
            <button
              key={seg.id}
              onClick={() => setActive(seg.id)}
              className={`px-6 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 tracking-wide ${
                active === seg.id
                  ? "bg-gold text-bg shadow-gold-glow"
                  : "bg-surface2 text-muted border border-border/40 hover:text-secondary hover:border-border"
              }`}
            >
              {seg.label}
            </button>
          ))}
        </div>

        {/* Before / After */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-5 max-w-[900px] mx-auto"
          >
            {/* Before */}
            <div className="rounded-card bg-surface1 border border-border/50 p-7 md:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-6 h-6 rounded-md bg-red-500/10 border border-red-500/20
                               flex items-center justify-center text-red-400 text-xs">✕</span>
                <h3 className="text-[13px] font-semibold text-secondary uppercase tracking-wider">
                  Before
                </h3>
              </div>
              <ul className="space-y-3.5">
                {segment.before.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                    <span className="text-border mt-1 text-xs">—</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="rounded-card bg-surface1 border border-gold/15 p-7 md:p-8 glow-gold">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-6 h-6 rounded-md bg-gold/10 border border-gold/20
                               flex items-center justify-center text-gold text-xs">✓</span>
                <h3 className="text-[13px] font-semibold text-gold uppercase tracking-wider">
                  After
                </h3>
              </div>
              <ul className="space-y-3.5">
                {segment.after.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-secondary leading-relaxed">
                    <span className="text-gold mt-1 text-xs">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
