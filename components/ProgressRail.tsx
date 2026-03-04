"use client";

import { motion, useScroll } from "framer-motion";

export default function ProgressRail() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
      <div className="w-[3px] h-20 bg-border/30 rounded-full overflow-hidden">
        <motion.div
          className="w-full bg-gold rounded-full origin-top"
          style={{ scaleY: scrollYProgress }}
        />
      </div>
    </div>
  );
}
