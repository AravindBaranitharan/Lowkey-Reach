"use client";

import { motion } from "framer-motion";

const problems = [
  {
    number: "01",
    title: "Generic templates get ignored",
    description:
      "You copy-paste the same cold email to 500 people and wonder why your reply rate is 0.3%. Inboxes are smarter now — and so are your leads.",
    accent: "gold",
  },
  {
    number: "02",
    title: "Manual personalization doesn't scale",
    description:
      "Researching each lead for 15 minutes? At 20 leads a day, that's your entire workday gone — with zero guarantee of a reply.",
    accent: "blue",
  },
  {
    number: "03",
    title: "AI slop is painfully obvious",
    description:
      "Recipients can smell generic AI-generated outreach from a mile away. Cookie-cutter AI means instant archive. You need something better.",
    accent: "gold",
  },
];

export default function ProblemCards() {
  return (
    <section className="section-padding bg-surface1/40">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[11px] text-gold uppercase tracking-[0.2em] mb-4 font-medium">
            The Problem
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            Outreach is broken.{" "}
            <span className="italic text-secondary">You know it.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group rounded-card bg-surface1 border border-border/50 p-7 md:p-8
                         hover:border-border hover:shadow-card-hover hover:-translate-y-[3px]
                         transition-all duration-300 flex flex-col"
            >
              <span
                className={`text-[11px] font-mono tracking-widest mb-5 block ${
                  problem.accent === "gold" ? "text-gold" : "text-blue"
                }`}
              >
                {problem.number}
              </span>
              <h3 className="text-[17px] font-semibold text-primary mb-3 leading-snug">
                {problem.title}
              </h3>
              <p className="text-sm text-secondary leading-relaxed flex-1">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
