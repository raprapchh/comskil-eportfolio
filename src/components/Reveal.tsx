"use client";

import { motion } from "framer-motion";

// Subtle fade-up on scroll. The static HTML starts hidden (opacity 0), so globals.css and the <noscript>
// style in layout.tsx force [data-reveal] visible for reduced motion, print and no-JS visitors.
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
