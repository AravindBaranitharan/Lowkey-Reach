"use client";

import { motion } from "framer-motion";

const problems = [
  {
    number: "01",
    title: "Template fatigue",
    description:
      "Prospects see identical mail-merge copy every day, so generic outreach gets ignored in seconds.",
    accent: "gold",
  },
  {
    number: "02",
    title: "Manual research bottlenecks",
    description:
      "Personalizing every lead by hand does not scale, and your team burns hours before sending.",
    accent: "blue",
  },
  {
    number: "03",
    title: "No feedback loop",
    description:
      "Without clear signal tracking, teams repeat weak messaging and miss what actually drives replies.",
    accent: "gold",
  },
];

export default function ProblemCards() {
  return (
    <section className="section-padding bg-surface1/35">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-14"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">The Problem</p>
          <h2 className="mx-auto max-w-[20ch] font-serif text-section font-semibold text-primary">
            Most outreach is loud.
            <span className="ml-2 italic text-secondary">Effective outreach feels personal.</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {problems.map((problem, i) => (
            <motion.article
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group flex h-full flex-col rounded-card border border-border/50 bg-surface1 p-7 transition-all duration-300 hover:-translate-y-[3px] hover:border-border hover:shadow-card-hover md:p-8"
            >
              <span
                className={`mb-5 block text-[11px] font-mono tracking-widest ${
                  problem.accent === "gold" ? "text-gold" : "text-blue"
                }`}
              >
                {problem.number}
              </span>
              <h3 className="mb-3 text-[18px] font-semibold leading-snug text-primary">{problem.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-secondary">{problem.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
