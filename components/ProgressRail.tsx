"use client";

import { motion, useScroll } from "framer-motion";

export default function ProgressRail() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <div className="h-24 w-[4px] overflow-hidden rounded-full bg-[#d8d1e8]">
        <motion.div
          className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#7c3aed] to-[#db2777]"
          style={{ scaleY: scrollYProgress }}
        />
      </div>
    </div>
  );
}

