"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

const titleClass =
  "mx-auto w-full max-w-[1200px] px-6 font-gpn-condensed text-title leading-none text-[#0070ba] uppercase min-[1200px]:px-0";

export function GrowTitle({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const words = typeof children === "string" ? children.split(" ") : null;

  if (!words || reduce) {
    return <h2 className={titleClass}>{children}</h2>;
  }

  return (
    <h2 className={titleClass}>
      <motion.span
        className="inline"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.9 }}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline">
            <span className="inline-block overflow-hidden align-bottom pt-[0.08em] pb-[0.16em] -my-[0.08em]">
              <motion.span
                className="inline-block"
                style={{ transformOrigin: "50% 100%" }}
                variants={{
                  hidden: { y: "115%", rotate: index % 2 === 0 ? -8 : 7 },
                  show: {
                    y: "0%",
                    rotate: 0,
                    transition: { duration: 0.78, delay: index * 0.11, ease: EASE },
                  },
                }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </h2>
  );
}
