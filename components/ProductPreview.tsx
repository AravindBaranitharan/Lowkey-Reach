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
        "Every message is researched and written from scratch. Our AI reads their latest posts, company news, and mutual connections to craft something genuinely relevant.",
      mockLines: [
        { text: "Hey Marcus — saw your talk at SaaStr on PLG metrics.", dim: false },
        { text: "Your point about activation rate > sign-ups really resonated.", dim: false },
        { text: "We're building a tool that helps teams like yours track", dim: false },
        { text: "exactly that — would love 15 mins to show you.", dim: false },
        { text: "", dim: true },
        { text: "Free this Thursday?", dim: false },
      ],
    },
  },
  {
    id: "personalize",
    label: "Personalize",
    content: {
      heading: "Fine-tune voice & tone",
      description:
        "Adjust formality, add your signature phrases, set guardrails. The AI adapts to sound like you — not like a robot pretending to be you.",
      mockLines: [
        { text: "Tone        Casual, friendly", dim: false },
        { text: "Phrase      \"Would love to jam on this\"", dim: false },
        { text: "Avoid       Corporate jargon, exclamation marks", dim: true },
        { text: "Max length  80 words", dim: true },
        { text: "Always      Mention mutual connections", dim: false },
      ],
    },
  },
  {
    id: "track",
    label: "Track",
    content: {
      heading: "Real-time analytics dashboard",
      description:
        "See who opened, who clicked, who replied — all in real-time. Smart follow-ups trigger automatically based on engagement signals.",
      mockLines: [
        { text: "Sent: 142     Opened: 96 (67%)", dim: false },
        { text: "Replied: 48 (34%)    Booked: 12", dim: false },
        { text: "", dim: true },
        { text: "Hot leads    Sarah C., Marcus T., Priya K.", dim: false },
        { text: "Follow-up    8 contacts due tomorrow", dim: true },
      ],
    },
  },
];

export default function ProductPreview() {
  const [activeTab, setActiveTab] = useState("draft");
  const active = tabs.find((t) => t.id === activeTab)!;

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
            Product Preview
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            See it in <span className="italic text-gradient-gold">action</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-[720px] mx-auto"
        >
          {/* Tab switcher */}
          <div className="flex gap-1 p-1 bg-surface2 border border-border/40 rounded-full w-fit mx-auto mb-9">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-2.5 text-[13px] font-medium rounded-full transition-colors tracking-wide ${
                  activeTab === tab.id
                    ? "text-bg"
                    : "text-muted hover:text-secondary"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activePreviewTab"
                    className="absolute inset-0 bg-gold rounded-full"
                    transition={{ type: "spring", bounce: 0.12, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="bg-surface1 rounded-card border border-border/50 shadow-luxury-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="p-7 md:p-9"
              >
                <h3 className="text-[17px] font-semibold text-primary mb-2">
                  {active.content.heading}
                </h3>
                <p className="text-sm text-secondary leading-relaxed mb-7 max-w-prose">
                  {active.content.description}
                </p>

                {/* Mock terminal */}
                <div className="bg-surface2/80 rounded-2xl p-5 font-mono text-[13px] border border-border/30 space-y-1">
                  {active.content.mockLines.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.text === ""
                          ? "h-3"
                          : line.dim
                          ? "text-muted"
                          : "text-secondary"
                      }
                    >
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
