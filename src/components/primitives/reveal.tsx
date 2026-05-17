"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

/**
 * E3 scroll reveal. DESIGN.md motion: translateY(22px) + blur(6px) clearing
 * to rest, 0.8s house easing, staggered via `delay`.
 *
 * CRITICAL SAFETY RULE (DESIGN.md): opacity is held at 1 throughout. Only Y
 * and blur animate. An `initial: { opacity: 0 }` produces blank sections in
 * headless screenshots, SSR snapshots, and crawler captures because the
 * IntersectionObserver fires too slowly relative to programmatic scroll.
 * Translate + blur give the E3 reveal feel; a blurred frame is recoverable,
 * an invisible one is not. Do not animate opacity here.
 */
interface RevealProps {
  children: ReactNode;
  /** Stagger delay in seconds. Mirrors E3 data-d steps (0.08s each). */
  delay?: number;
  className?: string;
  /** Slide distance in px. Default 22 per DESIGN.md. */
  y?: number;
}

export function Reveal({ children, delay = 0, className, y = 22 }: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ y, filter: "blur(6px)" }}
      whileInView={{ y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
