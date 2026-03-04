"use client";

import { motion } from "framer-motion";

const logos = [
  "Acme Co",
  "TechFlow",
  "Streamline",
  "Vertex AI",
  "NovaPulse",
  "CircuitHQ",
];

const stats = [
  { value: "2,400+", label: "Creators & Founders" },
  { value: "1.2M", label: "Messages Sent" },
  { value: "3.1×", label: "Avg. Reply Uplift" },
];

export default function TrustStrip() {
  return (
    <section className="pt-10 pb-14 md:pt-12 md:pb-16">
      <div className="container-main">
        {/* Logo row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[11px] text-muted uppercase tracking-[0.2em] text-center mb-7">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 mb-10">
            {logos.map((name) => (
              <span
                key={name}
                className="text-sm font-medium text-secondary/50 tracking-wider select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stat chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3.5 px-6 py-3.5 bg-surface1 rounded-full
                         border border-border/50 shadow-luxury"
            >
              <span className="text-lg font-bold text-gold">{stat.value}</span>
              <span className="text-sm text-secondary">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
