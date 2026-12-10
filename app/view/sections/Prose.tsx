"use client";

import { motion, useReducedMotion } from "motion/react";
import { Children, isValidElement, type ReactNode } from "react";

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={`flex w-full flex-col gap-12 text-xl ${className}`}
    >
      {Children.map(children, (child, index) =>
        isValidElement(child) ? (
          <motion.div
            key={index}
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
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
