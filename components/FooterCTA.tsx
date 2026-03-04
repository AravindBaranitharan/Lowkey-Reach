"use client";

import { motion } from "framer-motion";

export default function FooterCTA() {
  return (
    <section className="section-padding bg-surface1/35">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[24px] border border-border/55 bg-surface2 px-8 py-14 text-center shadow-luxury-lg md:px-16 md:py-20"
        >
          <div className="pointer-events-none absolute right-1/4 top-0 h-[300px] w-[420px] rounded-full bg-gold/[0.05] blur-[100px]" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-[220px] w-[320px] rounded-full bg-blue/[0.04] blur-[80px]" />

          <div className="relative z-10">
            <h2 className="mx-auto mb-5 max-w-[21ch] font-serif text-section font-semibold text-primary">
              Make every first message feel intentional.
            </h2>
            <p className="mx-auto mb-9 max-w-[48ch] text-body-lg text-secondary">
              Join teams that replaced noisy outbound with context-rich outreach that earns real replies.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#pricing"
                className="flex h-[52px] items-center gap-2.5 rounded-full bg-gold px-9 text-[13px] font-semibold uppercase tracking-[0.08em] text-bg transition-all duration-300 hover:bg-gold-dim"
              >
                Start Free Trial
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#"
                className="flex h-[48px] items-center rounded-full border border-border px-8 text-[13px] font-medium uppercase tracking-[0.08em] text-secondary transition-all duration-300 hover:border-secondary/40 hover:text-primary"
              >
                Book a Demo
              </a>
            </div>
            <p className="mt-6 text-[11px] tracking-wide text-muted">No credit card required. 14-day trial. Cancel anytime.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
