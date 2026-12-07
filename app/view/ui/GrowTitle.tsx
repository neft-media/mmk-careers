"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function GrowTitle({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.h2
      className="mx-auto w-full max-w-[1200px] origin-left px-6 font-gpn-condensed text-title leading-none text-[#0070ba] uppercase min-[1200px]:px-0"
      initial={reduce ? false : { opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: reduce ? 0 : 0.75, ease: [0.22, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.h2>
  );
}
