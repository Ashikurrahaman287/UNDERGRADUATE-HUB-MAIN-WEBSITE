"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";
import { motionTokens } from "@/lib/motion";

export function MotionReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0.72, y: motionTokens.distance.reveal }}
        viewport={{ once: true, amount: 0.12, margin: "0px 0px -8% 0px" }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: motionTokens.duration.reveal,
          delay,
          ease: motionTokens.ease,
        }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function MotionItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0.72, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{
          duration: motionTokens.duration.reveal,
          ease: motionTokens.ease,
        }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
