"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "01",
    title: "Deep Lead Research",
    description:
      "Scan public context from profiles, posts, and company updates before writing the first line.",
    size: "large",
  },
  {
    icon: "02",
    title: "Tone Lock",
    description:
      "Train on your language patterns so outreach stays consistent with your brand voice.",
    size: "medium",
  },
  {
    icon: "03",
    title: "Adaptive Sequences",
    description:
      "Follow-up branches change automatically based on opens, replies, and intent signals.",
    size: "medium",
  },
  {
    icon: "04",
    title: "CRM Sync",
    description:
      "Bi-directional sync keeps contacts, stages, and activity aligned across your stack.",
    size: "medium",
  },
  {
    icon: "05",
    title: "Deliverability Guard",
    description:
      "Pacing, warmup checks, and spam-risk controls protect domain health while scaling.",
    size: "medium",
  },
  {
    icon: "06",
    title: "Performance Board",
    description:
      "Track campaign quality with live conversion metrics and message-level comparisons.",
    size: "large",
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-14"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Features</p>
          <h2 className="mx-auto max-w-[20ch] font-serif text-section font-semibold text-primary">
            Built for teams who care about tone, timing, and trust.
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`group rounded-card border border-border/55 bg-surface1 p-7 transition-all duration-300 hover:-translate-y-[3px] hover:border-gold/25 hover:shadow-card-hover md:p-8 ${
                feature.size === "large" ? "lg:col-span-2" : ""
              }`}
            >
              <span className="mb-5 inline-block rounded-md border border-gold/15 bg-gold/5 px-2.5 py-1 text-[11px] font-mono tracking-widest text-gold">
                {feature.icon}
              </span>
              <h3 className="mb-2.5 text-[18px] font-semibold leading-snug text-primary transition-colors duration-300 group-hover:text-gold">
                {feature.title}
              </h3>
              <p className="max-w-prose text-sm leading-relaxed text-secondary">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
