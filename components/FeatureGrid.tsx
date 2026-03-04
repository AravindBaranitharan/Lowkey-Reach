"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "01",
    title: "Deep Lead Research",
    description:
      "Our AI reads their tweets, LinkedIn posts, blog articles, and company news before writing a single word.",
    size: "large",
  },
  {
    icon: "02",
    title: "Your Voice, Amplified",
    description:
      "Train the AI on your past emails. It learns your tone, quirks, and style — then writes as you.",
    size: "medium",
  },
  {
    icon: "03",
    title: "Smart Sequences",
    description:
      "Multi-step follow-ups that adapt based on engagement. Opens trigger one path, no-opens trigger another.",
    size: "medium",
  },
  {
    icon: "04",
    title: "CRM Sync",
    description:
      "Two-way sync with HubSpot, Salesforce, and Pipedrive. Leads, stages, and conversations stay in sync.",
    size: "medium",
  },
  {
    icon: "05",
    title: "Deliverability Guard",
    description:
      "Built-in warm-up, domain rotation, and spam-score checking. Your emails land in the inbox, not spam.",
    size: "medium",
  },
  {
    icon: "06",
    title: "One-Click Campaigns",
    description:
      "Upload leads, review AI drafts, hit send. Launch a full personalized campaign in under 5 minutes.",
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
          className="text-center mb-14"
        >
          <p className="text-[11px] text-gold uppercase tracking-[0.2em] mb-4 font-medium">
            Features
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            Everything you need.{" "}
            <span className="italic text-secondary">Nothing you don&apos;t.</span>
          </h2>
        </motion.div>

        {/* Asymmetric grid: 2 large + 4 medium */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`group rounded-card bg-surface1 border border-border/50 p-7 md:p-8
                         hover:border-gold/20 hover:shadow-card-hover hover:-translate-y-[3px]
                         transition-all duration-300 ${
                           feature.size === "large" ? "lg:col-span-2" : ""
                         }`}
            >
              <span className="inline-block text-[11px] font-mono text-gold tracking-widest mb-5 px-2.5 py-1
                              bg-gold/5 border border-gold/10 rounded-md">
                {feature.icon}
              </span>
              <h3 className="text-[17px] font-semibold text-primary mb-2.5 leading-snug
                           group-hover:text-gold transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm text-secondary leading-relaxed max-w-prose">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
