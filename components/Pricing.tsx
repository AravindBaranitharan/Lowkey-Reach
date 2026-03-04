"use client";

import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-surface1/35">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-14"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Pricing</p>
          <h2 className="font-serif text-section font-semibold text-primary">
            Start lean. Scale when your engine is proven.
          </h2>
          <p className="mt-4 text-sm text-secondary">Lock in beta pricing before the public rollout.</p>
        </motion.div>

        <div className="mx-auto grid max-w-[860px] gap-6 md:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="glow-gold relative rounded-card border border-gold/25 bg-surface1 p-8 md:p-9"
          >
            <div className="absolute -top-3 left-7 rounded-full bg-gold px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-bg">
              Recommended
            </div>
            <h3 className="mb-1 text-lg font-semibold text-primary">Beta Pro</h3>
            <p className="mb-5 text-xs text-muted">For solo builders and lean teams</p>
            <div className="mb-7 flex items-baseline gap-1.5">
              <span className="font-serif text-[44px] font-bold text-primary">$39</span>
              <span className="text-sm text-muted">/month</span>
            </div>
            <ul className="mb-8 space-y-3">
              {[
                "5,000 personalized sends per month",
                "Tone Lock and Persona Memory",
                "Smart follow-up automation",
                "Real-time performance analytics",
                "CRM integrations",
                "Priority onboarding support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-secondary">
                  <span className="mt-0.5 text-xs text-gold">+</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block h-[52px] w-full rounded-full bg-gold text-center text-[13px] font-semibold uppercase tracking-[0.08em] leading-[52px] text-bg transition-colors duration-300 hover:bg-gold-dim"
            >
              Reserve Beta Spot
            </a>
            <p className="mt-3.5 text-center text-[11px] tracking-wide text-muted">No credit card required</p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-card border border-border/55 bg-surface1 p-8 md:p-9"
          >
            <h3 className="mb-1 text-lg font-semibold text-primary">Studio</h3>
            <p className="mb-5 text-xs text-muted">For multi-brand teams and agencies</p>
            <div className="mb-7 flex items-baseline gap-1.5">
              <span className="font-serif text-[44px] font-bold text-primary">Custom</span>
            </div>
            <ul className="mb-8 space-y-3">
              {[
                "Unlimited message volume",
                "Workspace and role controls",
                "Advanced routing workflows",
                "Custom integrations and API",
                "Dedicated success manager",
                "SLA and premium support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-0.5 text-xs text-border">+</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block h-[48px] w-full rounded-full border border-border text-center text-[13px] font-medium uppercase tracking-[0.08em] leading-[48px] text-secondary transition-all duration-300 hover:border-secondary/40 hover:text-primary"
            >
              Talk to Sales
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
