"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

/**
 * DESIGN.md motion rules:
 *   Allowed:   Fade-in on scroll (0.6s duration, ease-out), subtle Y translate 8-16px
 *   Forbidden: Parallax, bouncing, spring overshoot, marquees, big entrance animations
 *
 * Implementation note: opacity is held at 1 throughout. Only Y translates on
 * scroll-in. An `initial: { opacity: 0 }` produces blank sections in headless
 * screenshots, SSR snapshots, and crawler captures because IntersectionObserver
 * fires too slowly relative to scroll. The Y translate alone is enough motion
 * per the DESIGN.md spec, and the result is visible to crawlers + screenshot
 * tools regardless of JS state.
 */
interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Slide distance in pixels. Default 12. Keep within DESIGN.md 8-16px. */
  y?: number;
}

export function Reveal({ children, delay = 0, className, y = 14 }: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ y }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
