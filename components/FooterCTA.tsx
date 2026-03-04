"use client";

import { motion } from "framer-motion";

export default function FooterCTA() {
  return (
    <section className="section-padding bg-surface1/40">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[24px] bg-surface2 border border-border/50 overflow-hidden
                     px-8 py-16 md:px-16 md:py-20 text-center shadow-luxury-lg"
        >
          {/* Accent blurs */}
          <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-gold/[0.04] rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[300px] h-[200px] bg-blue/[0.03] rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-section font-serif font-semibold text-primary mb-5 max-w-[20ch] mx-auto">
              Ready to send outreach that{" "}
              <span className="italic text-gradient-gold">actually works</span>?
            </h2>
            <p className="text-secondary text-body-lg mb-9 max-w-[48ch] mx-auto">
              Join 2,400+ founders and creators who stopped spamming and started connecting.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#pricing"
                className="h-[52px] px-9 bg-gold text-bg font-semibold rounded-full
                           hover:bg-gold-dim transition-all duration-300 flex items-center gap-2.5
                           text-[14px] tracking-wide"
              >
                Start Free Trial
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#"
                className="h-[48px] px-8 border border-border hover:border-secondary/30 text-secondary
                           hover:text-primary font-medium rounded-full transition-all duration-300
                           flex items-center text-[14px] tracking-wide"
              >
                Book a Demo
              </a>
            </div>
            <p className="mt-6 text-[11px] text-muted tracking-wide">
              No credit card required &middot; 14-day free trial &middot; Cancel anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
