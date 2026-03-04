"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
      {/* Announcement bar */}
      <div className="bg-surface1 border-b border-border/50 text-center text-sm py-2.5 px-4">
        <span className="text-secondary text-xs tracking-wide">Early access is live</span>
        <span className="text-border mx-2">—</span>
        <a
          href="#pricing"
          className="text-gold text-xs font-medium hover:text-gold-dim transition-colors tracking-wide"
        >
          Lock in beta pricing &rarr;
        </a>
      </div>

      {/* Sticky nav */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 h-[80px] flex items-center ${
          scrolled
            ? "bg-surface1/95 backdrop-blur-xl border-b border-border/40"
            : "bg-transparent"
        }`}
      >
        <div className="container-main w-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
              <span className="text-gold font-serif font-bold text-sm">LR</span>
            </div>
            <span className="font-medium text-[15px] tracking-tight text-primary">
              Lowkey<span className="text-gold">-Reach</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] text-secondary hover:text-primary transition-colors tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#pricing"
              className="h-[48px] px-7 bg-gold/10 text-gold text-[13px] font-semibold rounded-full
                         border border-gold/20 hover:bg-gold/15 hover:border-gold/30
                         transition-all duration-300 flex items-center tracking-wide"
            >
              Get Early Access
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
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

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="absolute top-full left-0 right-0 md:hidden overflow-hidden bg-surface1 border-b border-border/40"
            >
              <div className="flex flex-col gap-1 px-5 py-5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[13px] text-secondary hover:text-primary transition-colors py-3 tracking-wide uppercase"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#pricing"
                  className="mt-3 h-[48px] bg-gold/10 text-gold text-[13px] font-semibold rounded-full
                             border border-gold/20 flex items-center justify-center tracking-wide"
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
