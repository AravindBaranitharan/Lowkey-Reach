"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How is this different from Instantly, Lemlist, or Smartlead?",
    a: "Those tools help you send emails at scale. We help you write emails that actually get replies. Lowkey-Reach researches each lead individually and crafts hyper-personalized messages — not just mail-merge templates with {firstName} tags.",
  },
  {
    q: "Will recipients know it's AI-generated?",
    a: "No. Our AI is trained to match your voice and style. It references specific details about each lead (their recent posts, company news, mutual connections) that make every message feel hand-written.",
  },
  {
    q: "What data sources does the AI use for personalization?",
    a: "LinkedIn profiles, Twitter/X activity, blog posts, company news, funding announcements, podcast appearances, and more. We pull from public sources to find genuine conversation starters.",
  },
  {
    q: "Can I edit messages before they go out?",
    a: "Absolutely. You can review and edit every message, set up approval workflows, or let the AI send automatically once you're confident in the quality. Most users review for the first few days then switch to auto.",
  },
  {
    q: "What about email deliverability?",
    a: "We include built-in domain warm-up, SPF/DKIM verification, spam score checking, and smart sending limits. Your emails land in the primary inbox, not spam.",
  },
  {
    q: "How long until I see results?",
    a: "Most users see their first replies within 24-48 hours of launching their first campaign. Meaningful pipeline impact typically shows within the first 2 weeks.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — 14 days, no credit card required. You get full access to all features during the trial so you can see real results before committing.",
  },
  {
    q: "What CRMs do you integrate with?",
    a: "HubSpot, Salesforce, Pipedrive, and Apollo out of the box. We also support Zapier and have an API for custom integrations. CSV import/export works with everything else.",
  },
  {
    q: "Can I use this for LinkedIn outreach too?",
    a: "Currently we focus on email outreach with LinkedIn data for research. Native LinkedIn messaging is on our roadmap for Q2 2026.",
  },
  {
    q: "What happens if I go over my message limit?",
    a: "We'll notify you at 80% usage. You can upgrade anytime or wait for your limit to reset at the start of your billing cycle. We never charge overage fees.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[11px] text-gold uppercase tracking-[0.2em] mb-4 font-medium">
            FAQ
          </p>
          <h2 className="text-section font-serif font-semibold text-primary">
            Questions?{" "}
            <span className="italic text-gradient-gold">Answers.</span>
          </h2>
        </motion.div>

        <div className="max-w-[680px] mx-auto">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.3, delay: i * 0.02 }}
              className="border-b border-border/40"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-start justify-between gap-4 py-6 text-left group"
              >
                <span className="text-[15px] font-medium text-primary leading-relaxed
                               group-hover:text-gold transition-colors duration-200">
                  {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-md bg-surface2 border border-border/50
                             flex items-center justify-center text-muted text-xs transition-all duration-300
                             ${openIndex === i ? "rotate-45 bg-gold/10 border-gold/20 text-gold" : ""}`}
                >
                  +
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-sm text-secondary leading-relaxed max-w-prose">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
