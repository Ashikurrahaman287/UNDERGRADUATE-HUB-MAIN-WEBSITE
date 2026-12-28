"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { MotionReveal } from "@/components/motion/reveal";

export function HomepageReveal({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <MotionReveal className="homepage-reveal">
        {children}
      </MotionReveal>
    </MotionConfig>
  );
}
