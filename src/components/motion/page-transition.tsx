"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";
import { motionTokens } from "@/lib/motion";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
    <motion.div
      className="page-transition"
      initial={{ opacity: 0.96, y: motionTokens.distance.page }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: motionTokens.duration.page,
        ease: motionTokens.ease,
      }}
    >
      {children}
    </motion.div>
    </MotionConfig>
  );
}
