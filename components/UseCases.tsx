"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const segments = [
  {
    id: "founder",
    label: "Founders",
    before: [
      "Spending 2+ hours daily on manual outreach",
      "Getting 1-2% reply rates on cold campaigns",
      "No reliable follow-up process",
      "Losing momentum to faster competitors",
    ],
    after: [
      "Launch a 500-person campaign in under 20 minutes",
      "Average 34% reply rates with personalization",
      "Run automated multi-touch follow-ups",
      "Book 3-5x more meetings per week",
    ],
  },
  {
    id: "creator",
    label: "Creators",
    before: [
      "Pitching brands one by one with generic copy",
      "No visibility into proposal engagement",
      "Inconsistent follow-up discipline",
      "Missing sponsorship opportunities",
    ],
    after: [
      "Send personalized brand pitches at scale",
      "Tailor media-kit messaging per partner",
      "Track intent and prioritize warm responses",
      "Land 2-4x more brand deals monthly",
    ],
  },
  {
    id: "agency",
    label: "Agencies",
    before: [
      "SDRs stuck in repetitive prospecting cycles",
      "Inconsistent voice across outreach reps",
      "High cost per qualified meeting",
      "Scaling only by adding headcount",
    ],
    after: [
      "One SDR handles the output of several reps",
      "Maintain consistent brand voice at scale",
      "Cut cost per qualified meeting significantly",
      "Scale outreach without scaling team size",
    ],
  },
];

export default function UseCases() {
  const [active, setActive] = useState("founder");
  const segment = segments.find((s) => s.id === active)!;

  return (
    <section className="section-padding bg-surface1/35">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Use Cases</p>
          <h2 className="mx-auto max-w-[20ch] font-serif text-section font-semibold text-primary">
            Adapted to your workflow.
          </h2>
        </motion.div>

        <div className="mb-10 flex justify-center gap-2">
          {segments.map((seg) => (
            <button
              key={seg.id}
              onClick={() => setActive(seg.id)}
              className={`rounded-full px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] transition-all duration-300 ${
                active === seg.id
                  ? "bg-gold text-bg shadow-gold-glow"
                  : "border border-border/45 bg-surface2 text-muted hover:border-border hover:text-secondary"
              }`}
            >
              {seg.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mx-auto grid max-w-[940px] gap-5 md:grid-cols-2"
          >
            <article className="rounded-card border border-border/55 bg-surface1 p-7 md:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-red-500/20 bg-red-500/10 text-xs text-red-400">
                  x
                </span>
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-secondary">Before</h3>
              </div>
              <ul className="space-y-3.5">
                {segment.before.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-1 text-xs text-border">-</span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>

            <article className="glow-gold rounded-card border border-gold/18 bg-surface1 p-7 md:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-gold/25 bg-gold/10 text-xs text-gold">
                  +
                </span>
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">After</h3>
              </div>
              <ul className="space-y-3.5">
                {segment.after.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-secondary">
                    <span className="mt-1 text-xs text-gold">+</span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
