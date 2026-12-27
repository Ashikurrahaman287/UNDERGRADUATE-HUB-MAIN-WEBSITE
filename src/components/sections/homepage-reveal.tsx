"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

export function HomepageReveal({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="homepage-reveal"
        initial={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.12 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
