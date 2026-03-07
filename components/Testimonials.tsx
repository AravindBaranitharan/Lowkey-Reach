"use client";

import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-14"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Proof</p>
          <h2 className="font-serif text-section font-semibold text-primary">Results with receipts.</h2>
        </motion.div>

        <div className="mx-auto grid max-w-[1100px] gap-6 md:grid-cols-5">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3 flex flex-col justify-between rounded-card border border-border/55 bg-surface1 p-8 md:p-10"
          >
            <div>
              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-sm text-gold">
                    *
                  </span>
                ))}
              </div>
              <blockquote className="mb-8 font-serif text-[24px] leading-[1.38] text-primary md:text-[30px]">
                &ldquo;We switched from generic outbound tools and moved from 4% to 31% reply rate in the first week. Prospects assumed each note was hand-written.&rdquo;
              </blockquote>
            </div>
            <div className="flex items-center gap-4 border-t border-border/35 pt-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-gold/10 font-serif text-sm font-bold text-gold">
                PS
              </div>
              <div>
                <div className="text-sm font-semibold text-primary">Priya Sharma</div>
                <div className="text-xs text-muted">Head of Growth, NovaPulse</div>
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glow-gold md:col-span-2 rounded-card border border-gold/18 bg-surface1 p-8 md:p-10"
          >
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Case Study</p>
            <h3 className="mb-2 text-lg font-semibold text-primary">TechFlow</h3>
            <div className="mb-8">
              <span className="text-gradient-gold font-serif text-[56px] font-bold leading-none md:text-[64px]">412%</span>
              <p className="mt-2 text-sm text-secondary">Increase in booked meetings</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              {[
                { label: "Industry", value: "B2B SaaS" },
                { label: "Team", value: "3 SDRs" },
                { label: "Time", value: "2 weeks" },
                { label: "Volume", value: "2,400 sent" },
              ].map((detail) => (
                <div key={detail.label}>
                  <div className="mb-1 text-[11px] uppercase tracking-[0.12em] text-muted">{detail.label}</div>
                  <div className="text-sm font-medium text-primary">{detail.value}</div>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
