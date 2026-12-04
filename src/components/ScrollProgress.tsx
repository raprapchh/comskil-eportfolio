"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

// Thin accent line under the nav that fills as the page is read. Decorative: hidden from screen readers.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-scroll-progress
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}
