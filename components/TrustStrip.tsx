"use client";

import { motion } from "framer-motion";

const logos = ["Acme Co", "TechFlow", "Streamline", "Vertex AI", "NovaPulse", "CircuitHQ"];

const stats = [
  { value: "2,400+", label: "Creators and founders" },
  { value: "1.2M", label: "Messages sent" },
  { value: "3.1x", label: "Average reply uplift" },
];

export default function TrustStrip() {
  return (
    <section className="pb-12 pt-6 md:pb-14 md:pt-7">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-6 text-center text-[11px] uppercase tracking-[0.2em] text-muted">
            Trusted by teams at
          </p>
          <div className="mb-8 flex flex-wrap items-center justify-center gap-x-11 gap-y-3">
            {logos.map((name) => (
              <span key={name} className="select-none text-sm font-medium tracking-[0.08em] text-secondary/70">
                {name}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="flex items-center gap-3.5 rounded-full border border-border/60 bg-surface1 px-6 py-3.5 shadow-luxury"
            >
              <span className="text-lg font-bold text-gold">{stat.value}</span>
              <span className="text-sm text-secondary">{stat.label}</span>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
