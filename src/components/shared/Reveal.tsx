"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  // Seconds to wait; use a small step per card so a row appears one after another
  delay?: number;
};

// Fades content in and up the first time it scrolls into view.
// People who ask their device for less motion only get the fade, and without JavaScript everything is visible
// (see the noscript style in app/layout.tsx).
export const Reveal = ({ children, className, delay = 0 }: RevealProps) => {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        data-reveal
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
};
