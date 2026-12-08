"use client";

import { motion, useReducedMotion } from "motion/react";
import { Children, isValidElement, type ReactNode } from "react";

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={`mx-auto flex w-full max-w-[1200px] flex-col gap-[clamp(28px,3.125vw,60px)] px-6 text-body leading-[1.33] min-[1200px]:px-0 ${className}`}
    >
      {Children.map(children, (child, index) =>
        isValidElement(child) ? (
          <motion.div
            key={index}
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: "easeOut" }}
          >
            {child}
          </motion.div>
        ) : (
          child
        ),
      )}
    </div>
  );
}
