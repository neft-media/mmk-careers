"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`mx-auto flex w-full max-w-[1200px] flex-col gap-[clamp(28px,3.125vw,60px)] px-6 text-body leading-[1.33] min-[1200px]:px-0 ${className}`}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reduce ? 0 : 0.9, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
