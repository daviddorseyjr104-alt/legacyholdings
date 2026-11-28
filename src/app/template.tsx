"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

// Skip the transition on the very first load so it never delays first paint.
let navigated = false;

/** Route-level transition: a quiet fade between pages. Opacity only, so fixed
 *  descendants are never offset by a transformed ancestor. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animate = navigated && !reduce;
  useEffect(() => {
    navigated = true;
  }, []);
  return (
    <motion.div
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
