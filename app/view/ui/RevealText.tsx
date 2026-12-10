"use client";

import { useEffect, useRef, type ReactNode } from "react";

const selector = "p, [data-reveal]";

export function RevealText({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = [...root.querySelectorAll<HTMLElement>(selector)].filter(
      (node) => {
        if (node.closest("aside")) return false;
        if (node.tagName === "P" && node.closest("hgroup")) return false;
        return !node.parentElement?.closest("[data-reveal]");
      },
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          requestAnimationFrame(() => entry.target.setAttribute("data-reveal-on", ""));
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const frames: number[] = [];
    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      if (rect.bottom <= 0) continue;
      const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      node.setAttribute("data-reveal-pending", "");
      const frame = requestAnimationFrame(() => {
        node.setAttribute("data-reveal-ready", "");
        if (inView) {
          frames.push(requestAnimationFrame(() => node.setAttribute("data-reveal-on", "")));
          return;
        }
        observer.observe(node);
      });
      frames.push(frame);
    }

    return () => {
      observer.disconnect();
      for (const frame of frames) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  );
}
