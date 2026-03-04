"use client";

import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-surface1/40">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[11px] text-gold uppercase tracking-[0.2em] mb-4 font-medium">
            Pricing
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            Simple pricing.{" "}
            <span className="italic text-secondary">No surprises.</span>
          </h2>
          <p className="text-secondary mt-4 text-sm">
            Lock in beta pricing before we raise it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-[780px] mx-auto">
          {/* Beta Plan — primary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="relative rounded-card bg-surface1 border border-gold/25 p-8 md:p-9 glow-gold"
          >
            <div className="absolute -top-3 left-7 px-3.5 py-1 bg-gold text-bg text-[11px] font-bold
                          rounded-full tracking-wider uppercase">
              Most Popular
            </div>
            <h3 className="text-lg font-semibold text-primary mb-1">Beta Plan</h3>
            <p className="text-xs text-muted mb-5">Everything you need to get started</p>
            <div className="flex items-baseline gap-1.5 mb-7">
              <span className="text-[42px] font-serif font-bold text-primary">$49</span>
              <span className="text-muted text-sm">/month</span>
              <span className="ml-2.5 text-xs line-through text-muted/50">$99/mo</span>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                "500 AI-personalized messages/mo",
                "Unlimited lead imports",
                "CRM integrations (HubSpot, Salesforce)",
                "Smart sequences & follow-ups",
                "Real-time analytics dashboard",
                "Email deliverability tools",
                "Priority support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-secondary">
                  <span className="text-gold mt-0.5 text-xs">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block w-full h-[52px] bg-gold text-bg text-[14px] font-semibold rounded-full
                         text-center leading-[52px] hover:bg-gold-dim transition-colors duration-300 tracking-wide"
            >
              Start 14-Day Free Trial
            </a>
            <p className="text-[11px] text-muted text-center mt-3.5">
              No credit card required
            </p>
          </motion.div>

          {/* Enterprise — muted */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-card bg-surface1 border border-border/50 p-8 md:p-9"
          >
            <h3 className="text-lg font-semibold text-primary mb-1">Enterprise</h3>
            <p className="text-xs text-muted mb-5">For teams scaling outreach</p>
            <div className="flex items-baseline gap-1.5 mb-7">
              <span className="text-[42px] font-serif font-bold text-primary">Custom</span>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                "Unlimited messages",
                "Custom AI voice training",
                "Dedicated account manager",
                "Advanced API access",
                "Team workspace & permissions",
                "Custom integrations",
                "SLA & uptime guarantee",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted">
                  <span className="text-border mt-0.5 text-xs">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block w-full h-[48px] border border-border text-secondary text-[14px] font-medium
                         rounded-full text-center leading-[48px] hover:border-secondary/30 hover:text-primary
                         transition-all duration-300 tracking-wide"
            >
              Talk to Sales
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
