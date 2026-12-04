"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";

// Each word rises out of its own line box, one after the other. data-reveal: globals.css and the noscript
// style show the words as is for reduced motion, print and no-JS visitors.
export function WordReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {/* The space stays outside the inline-block, where the browser would drop it */}
      {i > 0 && " "}
      <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
        <motion.span
          data-reveal
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: delay + i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {word}
        </motion.span>
      </span>
    </Fragment>
  ));
}
