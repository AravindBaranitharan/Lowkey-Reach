"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  {
    id: "draft",
    label: "Draft",
    content: {
      heading: "AI-generated first drafts",
      description:
        "Every message is researched and written from scratch using prospect context from recent activity and company signals.",
      mockLines: [
        { text: "Hey Marcus - saw your SaaStr talk on PLG metrics.", dim: false },
        { text: "Your point on activation over sign-ups was sharp.", dim: false },
        { text: "We are building something adjacent for founder-led teams.", dim: false },
        { text: "Would you be open to a 15-minute idea swap this week?", dim: false },
      ],
    },
  },
  {
    id: "personalize",
    label: "Personalize",
    content: {
      heading: "Fine-tune voice and guardrails",
      description:
        "Adjust formality, preferred phrases, and hard limits so outreach keeps your style without sounding robotic.",
      mockLines: [
        { text: "Tone         Warm and concise", dim: false },
        { text: "Phrase       'Would love to jam on this'", dim: false },
        { text: "Avoid        Corporate jargon", dim: true },
        { text: "Max length   80 words", dim: true },
        { text: "Always       Mention shared context", dim: false },
      ],
    },
  },
  {
    id: "track",
    label: "Track",
    content: {
      heading: "Live conversion analytics",
      description:
        "See opens, replies, and meetings in real time while follow-up logic adapts automatically.",
      mockLines: [
        { text: "Sent: 142    Opened: 96 (67%)", dim: false },
        { text: "Replied: 48 (34%)   Meetings: 12", dim: false },
        { text: "Hot leads: Sarah C, Marcus T, Priya K", dim: false },
        { text: "Follow-up due tomorrow: 8 contacts", dim: true },
      ],
    },
  },
];

export default function ProductPreview() {
  const [activeTab, setActiveTab] = useState("draft");
  const active = tabs.find((t) => t.id === activeTab)!;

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
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Product Preview</p>
          <h2 className="mx-auto max-w-[20ch] font-serif text-section font-semibold text-primary">
            See the workflow before you commit.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-[860px]"
        >
          <div className="mx-auto mb-9 flex w-fit gap-1 rounded-full border border-border/45 bg-surface2 p-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-full px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] transition-colors ${
                  activeTab === tab.id ? "text-bg" : "text-muted hover:text-secondary"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activePreviewTab"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", bounce: 0.12, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-card border border-border/55 bg-surface1 shadow-luxury-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="p-7 md:p-9"
              >
                <h3 className="mb-2 text-[18px] font-semibold text-primary">{active.content.heading}</h3>
                <p className="mb-7 max-w-prose text-sm leading-relaxed text-secondary">{active.content.description}</p>

                <div className="space-y-1 rounded-2xl border border-border/30 bg-surface2/80 p-5 font-mono text-[13px]">
                  {active.content.mockLines.map((line, i) => (
                    <div key={i} className={line.dim ? "text-muted" : "text-secondary"}>
                      {line.text}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
