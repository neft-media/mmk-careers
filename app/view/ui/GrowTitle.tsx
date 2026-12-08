"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 0.7, 0.2, 1] as const;

const titleClass =
  "mx-auto w-full max-w-[1200px] font-gpn-condensed text-title leading-none uppercase";

export function GrowTitle({
  children,
  className = "px-6 text-[#0070ba] min-[1200px]:px-0",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const classes = `${titleClass} ${className}`.trim();

  if (typeof children !== "string" || reduce) {
    return <h2 className={classes}>{children}</h2>;
  }

  const words = children.trim().split(/ +/);

  return (
    <motion.h2
      className={classes}
      aria-label={children}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.65 }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.04 },
        },
      }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden
          className="inline-block overflow-hidden align-top pt-[0.2em] -mt-[0.2em] [clip-path:inset(-0.2em_-0.1em_-0.15em)]"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%" },
              show: {
                y: "0%",
                transition: { duration: 0.85, ease: EASE },
              },
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00a0" : null}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
