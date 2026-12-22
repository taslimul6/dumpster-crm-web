"use client";

import { motion, MotionConfig } from "motion/react";

// A short fade between pages. People who prefer reduced motion get no movement.
export default function Template({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
