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
          className="text-center mb-14"
        >
          <p className="text-[11px] text-gold uppercase tracking-[0.2em] mb-4 font-medium">
            Proof
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            Don&apos;t take our word for it
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-6 max-w-[1100px] mx-auto">
          {/* Large testimonial — 3 cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3 rounded-card bg-surface1 border border-border/50 p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-gold text-sm">&#9733;</span>
                ))}
              </div>
              <blockquote className="text-[22px] md:text-[26px] font-serif leading-[1.4] text-primary mb-8">
                &ldquo;We switched from Instantly and our reply rate went from 4% to 31%
                in the first week. The AI personalization is genuinely scary good —
                our leads think we spent{" "}
                <span className="text-gradient-gold italic">twenty minutes</span>{" "}
                researching each one.&rdquo;
              </blockquote>
            </div>
            <div className="flex items-center gap-4 pt-6 border-t border-border/30">
              <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/20
                            flex items-center justify-center text-gold font-serif font-bold text-sm">
                PS
              </div>
              <div>
                <div className="text-sm font-semibold text-primary">Priya Sharma</div>
                <div className="text-xs text-muted">Head of Growth, NovaPulse</div>
              </div>
            </div>
          </motion.div>

          {/* Case study card — 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 rounded-card bg-surface1 border border-gold/15 p-8 md:p-10 glow-gold"
          >
            <p className="text-[11px] text-gold font-medium uppercase tracking-[0.2em] mb-3">
              Case Study
            </p>
            <h3 className="text-lg font-semibold text-primary mb-2">TechFlow</h3>
            <div className="mb-8">
              <span className="text-[52px] md:text-[60px] font-serif font-bold text-gradient-gold leading-none">
                412%
              </span>
              <p className="text-sm text-secondary mt-2">increase in booked meetings</p>
            </div>
            <div className="grid grid-cols-2 gap-y-5 gap-x-4">
              {[
                { label: "Industry", value: "B2B SaaS" },
                { label: "Team size", value: "3 SDRs" },
                { label: "Time to result", value: "2 weeks" },
                { label: "Messages sent", value: "2,400" },
              ].map((detail) => (
                <div key={detail.label}>
                  <div className="text-[11px] text-muted uppercase tracking-wider mb-1">
                    {detail.label}
                  </div>
                  <div className="text-sm font-medium text-primary">{detail.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
