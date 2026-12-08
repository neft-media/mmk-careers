"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const START_FONT = Math.min(700, 1080 * 0.64);

const STATISTIC = (
  <>
    Высокий спрос на&nbsp;специалистов энергетической отрасли подтверждает статистика. За&nbsp;прошлый
    год потребность в&nbsp;электромонтажниках, техниках-электриках и&nbsp;электромонтерах в&nbsp;России
    выросла на&nbsp;57%. А&nbsp;в&nbsp;2026&nbsp;году электромонтажники вошли в&nbsp;топ-10 самых
    востребованных специалистов, сообщало РБК со&nbsp;ссылкой на&nbsp;данные кадрового портала hh.ru.
  </>
);

function PercentReadout() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const inView = useInView(ref, { once: true, amount: 0.28, margin: "0px 0px 12% 0px" });

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduce === null) return;
    if (reduce) {
      node.textContent = "57%";
      return;
    }
    count.set(0);
    const controls = animate(count, 57, {
      duration: 2.05,
      ease: [0.22, 0.7, 0.2, 1],
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}%`;
      },
    });
    return () => controls.stop();
  }, [count, inView, reduce]);

  return (
    <span className="inline-grid text-right tabular-nums">
      <span aria-hidden className="invisible col-start-1 row-start-1">
        57%
      </span>
      <span ref={ref} className="col-start-1 row-start-1">
        0%
      </span>
    </span>
  );
}

const STEP_EASE = [0.22, 0.7, 0.2, 1] as const;

function smooth(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

function percentSizes(viewW: number, viewH: number) {
  const stacked = viewW < 760;
  const start = Math.min(viewW * (700 / 1920), viewH * 0.64, (viewW - 40) / 2.4);
  const end = stacked
    ? Math.min(start * 0.62, Math.max(64, viewW * 0.26))
    : Math.min(280, viewW * (280 / 1920));
  const gapFull = Math.min(100, Math.max(20, viewW * 0.052));
  return { stacked, start, end, gapFull };
}

function percentFrame(progress: number, copyH: number, percentW: number) {
  const viewW = typeof window === "undefined" ? 1920 : window.innerWidth;
  const viewH = typeof window === "undefined" ? 1080 : window.innerHeight;
  const { stacked, start, end, gapFull } = percentSizes(viewW, viewH);
  const reveal = smooth(progress);
  const available = Math.max(0, viewW - 46 - percentW - gapFull);
  const textTarget = Math.min(800, available);
  return {
    stacked,
    fontSize: start + (end - start) * reveal,
    textWidth: textTarget * reveal,
    textLayout: textTarget,
    textHeight: Math.max(0, copyH) * reveal,
    opacity: reveal,
    gap: gapFull * reveal,
  };
}

export function PercentSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const percentRef = useRef<HTMLParagraphElement>(null);
  const finalPercentRef = useRef<HTMLSpanElement>(null);
  const layoutTick = useMotionValue(0);
  const live = useMotionValue(0);
  const visual = useMotionValue(0);
  const [stacked, setStacked] = useState(false);
  const inView = useInView(sectionRef, { once: true, amount: 0.9 });
  const frame = (progress: number) =>
    percentFrame(progress, copyRef.current?.scrollHeight ?? 0, finalPercentRef.current?.offsetWidth ?? 0);
  const fontSize = useTransform([visual, layoutTick, live], ([progress, , isLive]) =>
    isLive ? frame(Number(progress)).fontSize : START_FONT,
  );
  const textWidth = useTransform([visual, layoutTick, live], ([progress, , isLive]) =>
    isLive ? frame(Number(progress)).textWidth : 0,
  );
  const textLayout = useTransform([visual, layoutTick, live], ([progress, , isLive]) =>
    isLive ? frame(Number(progress)).textLayout : 800,
  );
  const textHeight = useTransform([visual, layoutTick, live], ([progress, , isLive]) =>
    isLive ? frame(Number(progress)).textHeight : 0,
  );
  const opacity = useTransform([visual, layoutTick, live], ([progress, , isLive]) =>
    isLive ? frame(Number(progress)).opacity : 0,
  );
  const textGap = useTransform([visual, layoutTick, live], ([progress, , isLive]) =>
    isLive ? frame(Number(progress)).gap : 0,
  );

  useEffect(() => {
    if (reduce !== false) return;
    const node = sectionRef.current;
    if (node && node.getBoundingClientRect().bottom < 0) {
      visual.set(1);
      return;
    }
    if (!inView) {
      visual.set(0);
      return;
    }
    const controls = animate(visual, 1, { duration: 1.15, ease: STEP_EASE });
    return () => controls.stop();
  }, [inView, reduce, visual]);

  useLayoutEffect(() => {
    const sync = () => {
      const { end } = percentSizes(window.innerWidth, window.innerHeight);
      if (finalPercentRef.current) finalPercentRef.current.style.fontSize = `${end}px`;
      setStacked(window.innerWidth < 760);
      layoutTick.set(layoutTick.get() + 1);
    };
    live.set(1);
    sync();
    const observer = new ResizeObserver(sync);
    if (copyRef.current) observer.observe(copyRef.current);
    if (finalPercentRef.current) observer.observe(finalPercentRef.current);
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [layoutTick, live]);

  if (reduce) {
    return (
      <section className="bg-[#e65907] px-[23px] py-[clamp(48px,8vw,100px)]">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-[clamp(20px,5.2vw,100px)] min-[760px]:flex-row min-[760px]:justify-center">
          <p className="shrink-0 font-gpn-condensed text-figure leading-none whitespace-nowrap text-white">
            57%
          </p>
          <p className="w-[800px] min-w-0 shrink text-body leading-[1.33] text-white">
            {STATISTIC}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex h-svh max-h-svh min-h-0 shrink-0 items-center justify-center overflow-hidden bg-[#e65907] px-[23px] [overflow-anchor:none]"
    >
      <span
        ref={finalPercentRef}
        aria-hidden
        className="pointer-events-none absolute font-gpn-condensed text-figure leading-none whitespace-nowrap opacity-0"
      >
        57%
      </span>
      <div className="flex w-full items-center justify-center">
        <motion.div
          className={
            stacked
              ? "flex w-full max-w-[800px] flex-col items-center [overflow-anchor:none]"
              : "flex items-center [overflow-anchor:none]"
          }
        >
          <motion.p
            ref={percentRef}
            className="shrink-0 font-gpn-condensed text-figure leading-none whitespace-nowrap text-white [overflow-anchor:none]"
            style={{ fontSize }}
          >
            <PercentReadout />
          </motion.p>
          <motion.div
            className="min-w-0 overflow-hidden opacity-0 [overflow-anchor:none]"
            style={
              stacked
                ? { height: textHeight, opacity, marginTop: textGap, width: "100%" }
                : { width: textWidth, opacity, marginLeft: textGap, minWidth: 0 }
            }
          >
            <motion.p
              ref={copyRef}
              className="max-w-none shrink-0 text-body leading-[1.33] text-white"
              style={{ width: stacked ? "100%" : textLayout }}
            >
              {STATISTIC}
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
