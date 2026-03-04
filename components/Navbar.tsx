"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <div className="border-b border-border/50 bg-gradient-to-r from-surface2/95 via-surface1/95 to-surface2/95 text-center px-4 py-2.5">
        <span className="text-secondary text-[11px] uppercase tracking-[0.18em]">Private beta is live</span>
        <span className="text-border mx-2">-</span>
        <a
          href="#pricing"
          className="text-gold text-[11px] font-semibold uppercase tracking-[0.16em] hover:text-[#dfc294] transition-colors"
        >
          Grab beta pricing
        </a>
      </div>

      <nav
        className={`sticky top-0 z-50 h-[84px] transition-all duration-500 ${
          scrolled
            ? "bg-surface1/90 backdrop-blur-2xl border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="container-main h-full flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
              <span className="text-gold font-serif font-bold text-sm">LR</span>
            </div>
            <span className="font-medium text-[16px] tracking-tight text-primary">
              Lowkey<span className="text-gold">-Reach</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] uppercase tracking-[0.14em] text-secondary hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <a
              href="#pricing"
              className="h-[52px] px-8 bg-gold text-bg text-[13px] font-semibold rounded-full hover:bg-gold-dim transition-all duration-300 tracking-[0.06em] uppercase flex items-center"
            >
              Get Early Access
            </a>
          </div>

          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`block w-5 h-[1.5px] bg-primary transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-primary transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-primary transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="absolute top-full left-0 right-0 md:hidden overflow-hidden bg-surface1 border-b border-border/50"
            >
              <div className="container-main py-5 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[12px] uppercase tracking-[0.14em] text-secondary hover:text-primary py-3 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#pricing"
                  className="mt-3 h-[50px] bg-gold text-bg text-[13px] uppercase tracking-[0.08em] font-semibold rounded-full flex items-center justify-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Early Access
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
