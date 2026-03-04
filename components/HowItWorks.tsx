"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Define your tone",
    description:
      "Upload examples and guardrails so every message matches your voice and brand standards.",
    detail: "Set language boundaries, preferred phrasing, and banned patterns.",
  },
  {
    number: "02",
    title: "Generate personal drafts",
    description:
      "Lowkey-Reach researches each lead and writes outreach copy grounded in real context.",
    detail: "No mail-merge filler and no recycled generic scripts.",
  },
  {
    number: "03",
    title: "Run measured follow-ups",
    description:
      "Launch sequences with timing controls, auto-stop logic, and signal-based prioritization.",
    detail: "Track opens, replies, meetings, and conversion quality in one view.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-14"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">How It Works</p>
          <h2 className="mx-auto max-w-[22ch] font-serif text-section font-semibold text-primary">
            A simple three-step system with premium control.
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group rounded-card border border-border/55 bg-surface1 p-7 transition-all duration-300 hover:-translate-y-[3px] hover:border-gold/25 hover:shadow-card-hover md:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-serif text-[44px] leading-none text-gold/95">{step.number}</span>
                <span className="h-px w-16 bg-gradient-to-r from-gold/40 to-transparent" />
              </div>
              <h3 className="mb-3 text-[18px] font-semibold leading-snug text-primary">{step.title}</h3>
              <p className="mb-3 text-sm leading-relaxed text-secondary">{step.description}</p>
              <p className="text-xs italic leading-relaxed text-muted">{step.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
