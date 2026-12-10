"use client";

import { motion, useReducedMotion } from "motion/react";
import { isValidElement, useLayoutEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.22, 0.7, 0.2, 1] as const;

function breakingSpaces(value: string) {
  return value.replace(/(?:(?!\u00A0)\s)+/g, " ").trim();
}

function toText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(toText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return toText(node.props.children);
  return "";
}

function lineGroups(root: HTMLElement) {
  const groups: string[][] = [];
  let currentTop = Number.NaN;
  for (const node of root.querySelectorAll<HTMLElement>("[data-word]")) {
    const word = node.textContent ?? "";
    const top = node.offsetTop;
    if (groups.length === 0 || Math.abs(top - currentTop) > 2) {
      groups.push([word]);
      currentTop = top;
    } else {
      groups[groups.length - 1].push(word);
    }
  }
  return groups;
}

export function SectionHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const measureRef = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<string[][] | null>(null);
  const text = breakingSpaces(toText(children));
  const words = text ? text.split(/(?:(?!\u00A0)\s)+/).filter(Boolean) : [];

  useLayoutEffect(() => {
    const root = measureRef.current;
    if (!root || reduce) return;
    const apply = () => {
      const next = lineGroups(root);
      setLines((prev) => {
        if (
          prev &&
          prev.length === next.length &&
          prev.every((line, index) => line.join(" ") === next[index].join(" "))
        ) {
          return prev;
        }
        return next;
      });
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(root);
    return () => observer.disconnect();
  }, [reduce, text]);

  if (reduce || words.length === 0) {
    return <h2 className={className}>{children}</h2>;
  }

  return (
    <h2 className={className}>
      <span
        ref={measureRef}
        aria-hidden
        className={lines ? "invisible block" : "block"}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`} data-word="" className="inline">
            {word}
            {index < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
      {lines ? (
        <motion.span
          className="absolute inset-x-0 top-0 flex flex-col"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {lines.map((line, index) => (
            <span
              key={`${line.join(" ")}-${index}`}
              className="block overflow-hidden py-[0.08em] -my-[0.08em]"
            >
              <motion.span
                className="block whitespace-nowrap will-change-transform"
                variants={{
                  hidden: { y: "110%" },
                  show: {
                    y: "0%",
                    transition: { duration: 0.85, ease: EASE },
                  },
                }}
              >
                {line.join(" ")}
              </motion.span>
            </span>
          ))}
        </motion.span>
      ) : null}
    </h2>
  );
}
