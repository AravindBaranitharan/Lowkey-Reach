"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How is this different from bulk outbound tools?",
    a: "Bulk tools optimize send volume. Lowkey-Reach optimizes message quality using lead-level context and tone controls before each send.",
  },
  {
    q: "Will messages look AI-generated?",
    a: "No. You define tone and phrasing guardrails so drafts match your writing style and avoid robotic patterns.",
  },
  {
    q: "Can we review drafts before sending?",
    a: "Yes. Teams can manually review every message or enable auto-send only after confidence is established.",
  },
  {
    q: "How quickly can we launch?",
    a: "Most teams go live in 60 to 90 minutes including voice setup, list import, and sequence checks.",
  },
  {
    q: "What about deliverability safeguards?",
    a: "Campaign pacing, stop rules, and quality checks are built in to reduce spam-like patterns and protect sender reputation.",
  },
  {
    q: "Is there a trial?",
    a: "Yes. You get 14 days of full access with no credit card required.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-14"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">FAQ</p>
          <h2 className="font-serif text-section font-semibold text-primary">Clear answers before you commit.</h2>
        </motion.div>

        <div className="mx-auto max-w-[760px] rounded-card border border-border/45 bg-surface1/70 px-6 md:px-8">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.3, delay: i * 0.02 }}
              className="border-b border-border/35 last:border-b-0"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="group flex w-full items-start justify-between gap-4 py-6 text-left"
              >
                <span className="text-[15px] font-medium leading-relaxed text-primary transition-colors duration-200 group-hover:text-gold">
                  {faq.q}
                </span>
                <span
                  className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border border-border/55 bg-surface2 text-xs text-muted transition-all duration-300 ${
                    openIndex === i ? "rotate-45 border-gold/25 bg-gold/10 text-gold" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-prose pb-6 text-sm leading-relaxed text-secondary">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
