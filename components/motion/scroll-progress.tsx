"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // Critically damped: damping ≈ 2·√(stiffness·mass), so the bar settles without overshoot.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    mass: 1,
    restDelta: 0.001,
  });
  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[60] h-0.5 origin-left"
      style={{
        scaleX,
        backgroundColor: "var(--brand-accent)",
      }}
    />
  );
}
