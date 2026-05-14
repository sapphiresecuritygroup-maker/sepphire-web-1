"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

/**
 * DESIGN.md motion rules:
 *   Allowed:   Fade-in on scroll (0.6s duration, ease-out), subtle Y translate 8-16px
 *   Forbidden: Parallax, bouncing, spring overshoot, marquees, big entrance animations
 *
 * This component is the ONLY motion primitive on the site. If you want
 * something to animate in, wrap it in Reveal. Anything else is decoration
 * we don't ship.
 *
 * Renders visible by default for SSR / reduced-motion / headless screenshots.
 */
interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Slide distance in pixels. Default 12. Keep within DESIGN.md 8-16px. */
  y?: number;
}

export function Reveal({ children, delay = 0, className, y = 12 }: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
