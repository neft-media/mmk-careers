"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, type RefObject } from "react";
import { usePinnedWheel } from "@/app/shared/hooks/usePinnedWheel";

const START_Y = 0.5;
const REVEAL_TRAVEL = 0.28;

function letterProgress(letter: HTMLElement | null, row: HTMLElement | null) {
  if (!letter || !row) return 0;
  const viewW = letter.ownerDocument.defaultView?.innerWidth ?? 0;
  const rowWidth = row.scrollWidth;
  if (viewW === 0 || rowWidth === 0) return 0;
  const left = letter.getBoundingClientRect().left;
  const offset = left - row.getBoundingClientRect().left;
  const finalLeft = offset + (viewW - rowWidth);
  const travel = viewW * REVEAL_TRAVEL;
  const end = Math.max(viewW - travel, finalLeft);
  const start = end + travel;
  if (left >= start) return 0;
  if (left <= end) return 1;
  return (start - left) / travel;
}

function ScrollLetter({
  char,
  fromTop,
  progress,
  rowRef,
  layoutTick,
}: {
  char: string;
  fromTop: boolean;
  progress: MotionValue<number>;
  rowRef: RefObject<HTMLElement | null>;
  layoutTick: MotionValue<number>;
}) {
  const letterRef = useRef<HTMLSpanElement>(null);
  const settled = useMotionValue(0);
  const from = fromTop ? -START_Y : START_Y;
  const pose = () => letterProgress(letterRef.current, rowRef.current);
  const y = useTransform([progress, layoutTick, settled], () => `${from * (1 - pose())}em`);
  const opacity = useTransform([progress, layoutTick, settled], () => pose());

  useLayoutEffect(() => {
    settled.set(settled.get() + 1);
  }, [settled]);

  return (
    <motion.span ref={letterRef} aria-hidden className="inline-block" style={{ y, opacity }}>
      {char === " " ? "\u00a0" : char}
    </motion.span>
  );
}

export function TitlePhrase({
  text,
  progress,
  rowRef,
  layoutTick,
  titleRef,
  inset = "screen",
}: {
  text: string;
  progress: MotionValue<number>;
  rowRef: RefObject<HTMLElement | null>;
  layoutTick: MotionValue<number>;
  titleRef?: RefObject<HTMLHeadingElement | null>;
  inset?: "screen" | "container";
}) {
  const letters = Array.from(text);
  const pad =
    inset === "container"
      ? "pr-[clamp(120px,18vw,360px)] pl-6"
      : "pr-[clamp(120px,18vw,360px)] pl-[clamp(24px,17.45vw,335px)]";

  return (
    <h2
      ref={titleRef}
      className={`flex shrink-0 items-center self-center font-gpn-condensed text-marquee leading-none whitespace-nowrap text-[#0070ba] ${pad}`}
    >
      <span className="sr-only">{text}</span>
      {letters.map((char, index) => {
        const letterIndex = letters.slice(0, index).filter((item) => item !== " ").length;
        return (
          <ScrollLetter
            key={`${char}-${index}`}
            char={char}
            fromTop={letterIndex % 2 === 0}
            progress={progress}
            rowRef={rowRef}
            layoutTick={layoutTick}
          />
        );
      })}
    </h2>
  );
}

export function HorizontalTitle({
  text,
  pullUp = false,
}: {
  text: string;
  pullUp?: boolean;
}) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const layoutTick = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const progress = useTransform([scrollYProgress, layoutTick], ([value]) => Number(value));
  const x = useTransform(progress, (value) => {
    const row = rowRef.current;
    const width = row?.scrollWidth ?? 0;
    const view = row?.parentElement?.clientWidth ?? 0;
    if (width === 0 || view === 0) return 0;
    return value * (view - width);
  });

  usePinnedWheel(trackRef, reduce !== true);

  useLayoutEffect(() => {
    if (reduce) return;
    const measure = () => {
      const track = trackRef.current;
      const row = rowRef.current;
      const view = row?.parentElement?.clientHeight || window.innerHeight;
      const width = row?.scrollWidth ?? 0;
      const viewW = row?.parentElement?.clientWidth ?? 0;
      if (!track || width === 0 || viewW === 0) return;
      track.style.height = `${view + Math.max(0, width - viewW)}px`;
      layoutTick.set(layoutTick.get() + 1);
    };
    measure();
    const raf = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    if (rowRef.current) observer.observe(rowRef.current);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce, layoutTick]);

  if (reduce) {
    return (
      <section className={pullUp ? "-mt-[clamp(80px,10.4vw,200px)]" : undefined}>
        <div className="flex min-h-svh items-center overflow-hidden px-6">
          <h2 className="font-gpn-condensed text-marquee leading-none text-[#0070ba]">
            {text}
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section className={pullUp ? "-mt-[clamp(80px,10.4vw,200px)]" : undefined}>
      <div ref={trackRef} className="relative min-h-svh">
        <div className="sticky top-0 flex h-svh w-full items-center overflow-hidden bg-white">
          <motion.div ref={rowRef} className="flex w-max items-center" style={{ x }}>
            <TitlePhrase text={text} progress={progress} rowRef={rowRef} layoutTick={layoutTick} inset="container" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
