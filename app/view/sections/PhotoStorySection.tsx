"use client";

import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import type { PlacedImage } from "@/app/shared/coverCrop";
import { CoverImage } from "@/app/view/ui/CoverImage";
import { HorizontalTitle, TitlePhrase } from "@/app/view/sections/HorizontalTitle";
import { useDesktopMotion } from "@/app/shared/hooks/useDesktopMotion";
import { usePinnedWheel } from "@/app/shared/hooks/usePinnedWheel";
import { getLenis } from "@/app/shared/lenis";

const STEP_EASE = [0.22, 0.7, 0.2, 1] as const;
const REWIND_EASE = [0.45, 0, 0.2, 1] as const;

function MobilePhotoStory({
  cover,
  coverAlt,
  coverClassName,
  coverShift,
  coverNarrowRight,
  panelClassName,
  story,
  pullUp,
}: {
  cover: PlacedImage;
  coverAlt: string;
  coverClassName: string;
  coverShift: number;
  coverNarrowRight: number;
  panelClassName: string;
  story: ReactNode;
  pullUp: boolean;
}) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const layoutTick = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const measure = () => {
    const viewH = stickyRef.current?.clientHeight || window.innerHeight;
    const storyH = storyRef.current?.scrollHeight ?? 0;
    const storyTravel = Math.max(0, storyH - viewH);
    return { viewH, rise: viewH, storyTravel, total: viewH + storyTravel + 48 };
  };

  const panelY = useTransform([scrollYProgress, layoutTick], () => {
    const { rise, total } = measure();
    const scrolled = total * scrollYProgress.get();
    return rise - Math.min(rise, scrolled);
  });
  const storyY = useTransform([scrollYProgress, layoutTick], () => {
    const { rise, storyTravel, total } = measure();
    const scrolled = total * scrollYProgress.get();
    return -Math.min(storyTravel, Math.max(0, scrolled - rise));
  });
  const photoY = useTransform([scrollYProgress, layoutTick], () => {
    const { rise, total } = measure();
    const t = rise === 0 ? 1 : Math.min(1, (total * scrollYProgress.get()) / rise);
    return `${-coverShift * 0.45 * t}%`;
  });

  useLayoutEffect(() => {
    const apply = () => {
      const { viewH, total } = measure();
      if (trackRef.current && viewH > 0) trackRef.current.style.height = `${viewH + total}px`;
      layoutTick.set(layoutTick.get() + 1);
    };
    apply();
    const observer = new ResizeObserver(apply);
    if (storyRef.current) observer.observe(storyRef.current);
    window.addEventListener("resize", apply);
    document.fonts?.ready.then(apply).catch(() => undefined);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, [layoutTick]);

  if (reduce) {
    return (
      <section className={pullUp ? "-mt-[clamp(80px,10.4vw,200px)]" : undefined}>
        <div className="relative h-svh w-full">
          <CoverImage
            image={cover}
            alt={coverAlt}
            className={coverClassName}
            frameClassName="absolute inset-0"
            sizes="100vw"
            narrowRight={coverNarrowRight}
          />
        </div>
        <div className={panelClassName}>{story}</div>
      </section>
    );
  }

  return (
    <section ref={trackRef} className={`relative h-svh ${pullUp ? "-mt-[clamp(80px,10.4vw,200px)]" : ""}`}>
      <div ref={stickyRef} className="sticky top-0 h-svh overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: photoY }}>
          <CoverImage
            image={cover}
            alt={coverAlt}
            className={coverClassName}
            frameClassName="absolute inset-0"
            sizes="100vw"
            narrowRight={coverNarrowRight}
          />
        </motion.div>
        <motion.div
          className={`absolute inset-0 overflow-hidden ${panelClassName}`}
          style={{ y: panelY }}
        >
          <motion.div ref={storyRef} style={{ y: storyY }}>
            {story}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function PhotoStorySection({
  title,
  cover,
  coverAlt,
  coverClassName = "object-cover object-[70%_center]",
  coverShift = 25,
  coverNarrowRight = 0,
  panelFrom = "right",
  panelClassName = "bg-[#e65907]",
  story,
  pullUp = false,
}: {
  title?: string;
  cover: PlacedImage;
  coverAlt: string;
  coverClassName?: string;
  coverShift?: number;
  coverNarrowRight?: number;
  panelFrom?: "left" | "right";
  panelClassName?: string;
  story: ReactNode;
  pullUp?: boolean;
}) {
  const desktop = useDesktopMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const layoutTick = useMotionValue(0);
  const panel = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const measure = () => {
    const viewW = stickyRef.current?.clientWidth ?? 0;
    const viewH = stickyRef.current?.clientHeight ?? 0;
    const titleW = titleRef.current?.offsetWidth ?? 0;
    const storyH = storyRef.current?.offsetHeight ?? 0;
    const shrink = viewW / 2;
    const hold = Math.round(viewH * 0.32);
    const storyTravel = Math.max(0, storyH - viewH);
    const tail = Math.max(0, 160 - storyTravel);
    return {
      viewW,
      viewH,
      titleW,
      shrink,
      hold,
      storyTravel,
      total: titleW + hold + storyTravel + tail,
    };
  };

  const frame = (progress: number, openPanel: number) => {
    const { viewW, titleW, shrink, hold, storyTravel, total } = measure();
    if (viewW === 0) {
      return { x: 0, photo: "100cqw", clip: "inset(0 0 0 100%)", y: 0, total: 0 };
    }
    const scrolled = total * progress;
    const panelT = Math.min(1, Math.max(0, openPanel));
    const titleX = -Math.min(scrolled, titleW);
    const titleRight = titleW + titleX;
    const titleInset = Math.min(100, Math.max(0, (titleRight / viewW) * 100));
    const storyScrolled = Math.min(storyTravel, Math.max(0, scrolled - titleW - hold));
    const photoPx = Math.round(viewW - shrink * panelT);
    const photo = `${photoPx}px`;
    const y = panelT > 0.001 ? -storyScrolled : 0;
    if (panelFrom === "left") {
      const half = Math.round(viewW / 2);
      return {
        x: -half * (1 - panelT),
        photo,
        clip: "inset(0 0 0 0)",
        y,
        total,
      };
    }
    return {
      x: titleX * (1 - panelT) - titleW * panelT,
      photo,
      clip: `inset(0 0 0 ${titleInset * (1 - panelT)}%)`,
      y,
      total,
    };
  };

  const x = useTransform([scrollYProgress, layoutTick, panel], ([progress, , openPanel]) => {
    return frame(Number(progress), Number(openPanel)).x;
  });
  const photoWidth = useTransform([scrollYProgress, layoutTick, panel], ([progress, , openPanel]) => {
    return frame(Number(progress), Number(openPanel)).photo;
  });
  const photoClip = useTransform([scrollYProgress, layoutTick, panel], ([progress, , openPanel]) => {
    return frame(Number(progress), Number(openPanel)).clip;
  });
  const y = useTransform([scrollYProgress, layoutTick, panel], ([progress, , openPanel]) => {
    return frame(Number(progress), Number(openPanel)).y;
  });
  const letterClock = useTransform([scrollYProgress, layoutTick, x, panel], () => scrollYProgress.get());
  const photoShift = useTransform(panel, (value) => `${-Number(value) * coverShift}%`);
  const halfWidth = useTransform([layoutTick, panel], () => {
    const viewW = stickyRef.current?.clientWidth ?? 0;
    return `${Math.round(viewW / 2)}px`;
  });

  useEffect(() => {
    if (!desktop) return;
    type Phase = "scroll" | "finish" | "done" | "rewind";
    const scrolledAt = (progress: number) => measure().total * progress;
    const gate = () => {
      const { titleW, hold } = measure();
      return titleW + hold;
    };
    let phase: Phase = scrolledAt(scrollYProgress.get()) >= gate() ? "done" : "scroll";
    let token = 0;
    let controls: { stop: () => void } | null = null;
    let releaseScroll: (() => void) | null = null;

    const holdScroll = () => {
      if (releaseScroll) return;
      getLenis()?.stop();
      const block = (event: Event) => {
        event.preventDefault();
      };
      const blockKeys = (event: KeyboardEvent) => {
        if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(event.key)) {
          event.preventDefault();
        }
      };
      window.addEventListener("wheel", block, { passive: false, capture: true });
      window.addEventListener("touchmove", block, { passive: false, capture: true });
      window.addEventListener("keydown", blockKeys, { capture: true });
      releaseScroll = () => {
        window.removeEventListener("wheel", block, { capture: true });
        window.removeEventListener("touchmove", block, { capture: true });
        window.removeEventListener("keydown", blockKeys, { capture: true });
        getLenis()?.start();
        releaseScroll = null;
      };
    };

    if (phase === "done") panel.set(1);
    else panel.set(0);

    const play = (
      to: number,
      duration: number,
      ease: readonly [number, number, number, number],
      done?: () => void,
    ) => {
      const id = ++token;
      controls?.stop();
      controls = animate(panel, to, {
        duration,
        ease,
        onComplete: () => {
          if (id !== token) return;
          controls = null;
          done?.();
        },
      });
    };

    const finish = () => {
      phase = "finish";
      holdScroll();
      play(1, 1.25, STEP_EASE, () => {
        if (phase !== "finish") return;
        phase = "done";
        releaseScroll?.();
      });
    };

    const rewind = () => {
      phase = "rewind";
      holdScroll();
      play(0, 1.05, REWIND_EASE, () => {
        if (phase !== "rewind") return;
        releaseScroll?.();
        if (scrolledAt(scrollYProgress.get()) >= gate()) {
          finish();
          return;
        }
        phase = "scroll";
      });
    };

    const unsub = scrollYProgress.on("change", (progress) => {
      const edge = gate();
      if (title && measure().titleW === 0) return;
      const scrolled = scrolledAt(progress);
      const entered = scrolled >= edge;
      const left = scrolled < edge - 24;
      if (entered && phase !== "finish" && phase !== "done") {
        finish();
        return;
      }
      if (left && (phase === "finish" || phase === "done")) rewind();
    });

    return () => {
      token += 1;
      controls?.stop();
      releaseScroll?.();
      unsub();
    };
  }, [desktop, panel, scrollYProgress, title]);

  usePinnedWheel(trackRef, desktop);

  useLayoutEffect(() => {
    if (!desktop) return;
    const apply = () => {
      const viewW = stickyRef.current?.clientWidth ?? 0;
      const viewH = stickyRef.current?.clientHeight || window.innerHeight;
      const titleW = titleRef.current?.offsetWidth ?? 0;
      const storyH = storyRef.current?.offsetHeight ?? 0;
      const hold = Math.round(viewH * 0.32);
      const storyTravel = Math.max(0, storyH - viewH);
      const total = titleW + hold + storyTravel + Math.max(0, 160 - storyTravel);
      if (trackRef.current) {
        trackRef.current.style.height = `${viewH + total}px`;
      }
      layoutTick.set(layoutTick.get() + 1);
    };
    let cancelled = false;
    const sync = () => {
      if (!cancelled) apply();
    };
    apply();
    const observer = new ResizeObserver(sync);
    if (titleRef.current) observer.observe(titleRef.current);
    if (storyRef.current) observer.observe(storyRef.current);
    window.addEventListener("resize", sync);
    document.fonts?.ready.then(sync).catch(() => undefined);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [desktop, layoutTick]);

  const sectionClass = pullUp
    ? "relative -mt-[clamp(80px,10.4vw,200px)] min-h-svh"
    : "relative min-h-svh";

  if (!desktop) {
    return (
      <>
        {title ? <HorizontalTitle text={title} pullUp={pullUp} /> : null}
        <MobilePhotoStory
          cover={cover}
          coverAlt={coverAlt}
          coverClassName={coverClassName}
          coverShift={coverShift}
          coverNarrowRight={coverNarrowRight}
          panelClassName={panelClassName}
          story={story}
          pullUp={!title && pullUp}
        />
      </>
    );
  }

  return (
    <section ref={trackRef} className={sectionClass}>
      <div
        ref={stickyRef}
        className="sticky top-0 h-svh w-full overflow-hidden bg-white [container-type:inline-size]"
      >
        <motion.div
          className={`absolute top-0 z-0 h-svh overflow-hidden ${panelFrom === "left" ? "right-0" : "left-0"}`}
          style={{ width: photoWidth, clipPath: photoClip }}
        >
          <motion.div className="absolute inset-y-0 left-0 h-full w-[100cqw]" style={{ x: photoShift }}>
            <Image src={cover} alt={coverAlt} placeholder="blur" fill sizes="100vw" className={coverClassName} />
          </motion.div>
        </motion.div>
        <motion.div
          ref={rowRef}
          className="relative z-10 flex h-full w-max items-stretch"
          style={{ x }}
        >
          {panelFrom === "left" ? (
            <motion.div
              className={`box-border h-svh shrink-0 overflow-hidden border-r border-white ${panelClassName}`}
              style={{ width: halfWidth }}
            >
              <motion.div ref={storyRef} style={{ y }}>
                {story}
              </motion.div>
            </motion.div>
          ) : null}
          {title ? (
            <TitlePhrase text={title} progress={letterClock} rowRef={rowRef} layoutTick={layoutTick} titleRef={titleRef} />
          ) : null}
          <motion.div
            aria-hidden
            className="h-full w-[100cqw] shrink-0"
            style={{ width: photoWidth }}
          />
          {panelFrom === "right" ? (
            <motion.div
              className={`box-border h-svh shrink-0 overflow-hidden border-l border-white ${panelClassName}`}
              style={{ width: halfWidth }}
            >
              <motion.div ref={storyRef} style={{ y }}>
                {story}
              </motion.div>
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
