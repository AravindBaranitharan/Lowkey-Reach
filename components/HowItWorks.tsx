"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Import your leads",
    description:
      "Upload a CSV, connect your CRM, or paste a LinkedIn URL. We pull in names, roles, companies, and recent activity automatically.",
    detail: "Works with HubSpot, Salesforce, Apollo, and CSV imports.",
  },
  {
    number: "02",
    title: "AI crafts the perfect message",
    description:
      "Our engine researches each lead — their tweets, posts, company news — and writes a message that sounds like you actually know them.",
    detail: "Each message is unique. No templates, no mail-merge tags.",
  },
  {
    number: "03",
    title: "Send, track, and book meetings",
    description:
      "Launch sequences with smart send-time optimization. Track opens, replies, and clicks in real-time. Watch your calendar fill up.",
    detail: "Built-in A/B testing and follow-up sequences included.",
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
          className="text-center mb-16"
        >
          <p className="text-[11px] text-gold uppercase tracking-[0.2em] mb-4 font-medium">
            How It Works
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            Three steps to{" "}
            <span className="italic text-gradient-gold">meaningful</span> outreach
          </h2>
        </motion.div>

        <div className="max-w-[680px] mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative flex gap-7 pb-14 last:pb-0 group"
            >
              {/* Timeline line */}
              {i < steps.length - 1 && (
                <div className="absolute left-[22px] top-[56px] w-px h-[calc(100%-56px)] bg-gradient-to-b from-border/60 to-border/20" />
              )}

              {/* Step number */}
              <div className="flex-shrink-0 w-[44px] h-[44px] rounded-xl bg-surface2 border border-border/60
                              flex items-center justify-center group-hover:border-gold/30 group-hover:bg-gold/5
                              transition-all duration-300">
                <span className="text-[13px] font-mono font-bold text-gold tracking-wider">
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 pt-1.5">
                <h3 className="text-[17px] font-semibold text-primary mb-2.5 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed mb-2.5 max-w-prose">
                  {step.description}
                </p>
                <p className="text-xs text-muted italic">{step.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
