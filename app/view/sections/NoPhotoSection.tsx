"use client";

import type { PlainPerson } from "@/app/model/people/people";
import { useDesktopMotion } from "@/app/shared/hooks/useDesktopMotion";
import { usePinnedWheel } from "@/app/shared/hooks/usePinnedWheel";
import { getLenis } from "@/app/shared/lenis";
import { TitlePhrase } from "@/app/view/sections/HorizontalTitle";
import { SectionTitle } from "@/app/view/sections/SectionTitle";
import QuoteIcon from "@/public/icons/quote.svg";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

const STEP_EASE = [0.22, 0.7, 0.2, 1] as const;
const REWIND_EASE = [0.45, 0, 0.2, 1] as const;
const STORY_REVEAL_DELAY_MS = 320;

function storyRevealClass(on: boolean) {
  return on ? "story-reveal story-reveal-on" : "story-reveal";
}

const pad = "px-[clamp(20px,3.125vw,60px)]";
const body = `${pad} text-body leading-[1.33]`;

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote
      className={`${pad} flex flex-col gap-[20px] border-y border-white/40 py-[clamp(24px,2.08vw,40px)]`}
    >
      <QuoteIcon aria-hidden className="h-auto w-[48.3114px] shrink-0 fill-current text-white/40" />
      <div className="text-body leading-[1.33]">{children}</div>
    </blockquote>
  );
}

function Aside({ name, role, asideQuote }: Pick<PlainPerson, "name" | "role" | "asideQuote">) {
  return (
    <>
      <header className={`${pad} flex flex-col gap-[5px]`}>
        <h2 className="font-gpn-condensed text-name leading-none uppercase">{name}</h2>
        <p className="max-w-[400px] text-role leading-none">{role}</p>
      </header>
      <Quote>{asideQuote}</Quote>
    </>
  );
}

function Story({
  paragraphs,
  footerQuote,
  footerBy,
}: Pick<PlainPerson, "paragraphs" | "footerQuote" | "footerBy">) {
  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={body}>
          {paragraph}
        </p>
      ))}
      {footerQuote ? (
        <Quote>
          <p>
            <em>{footerQuote}</em>
            {footerBy ? <span>{footerBy}</span> : null}
          </p>
        </Quote>
      ) : null}
    </>
  );
}

const column = "flex flex-col gap-[clamp(28px,3.125vw,60px)] py-[clamp(48px,5.2vw,100px)]";
const RISE_EASE = [0.16, 1, 0.3, 1] as const;

function Rise({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 72 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: RISE_EASE }}
    >
      {children}
    </motion.div>
  );
}

function MobilePlainStory({ person }: { person: PlainPerson }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <section className="flex flex-col text-white min-[1100px]:flex-row min-[1100px]:items-start">
        <aside className={`${column} w-full bg-[#0070ba] min-[1100px]:sticky min-[1100px]:top-0 min-[1100px]:w-[37.5%] min-[1100px]:self-start`}>
          <Aside name={person.name} role={person.role} asideQuote={person.asideQuote} />
        </aside>
        <div className={`${column} w-full shrink-0 bg-[#e65907] min-[1100px]:w-[min(1200px,62.5vw)]`}>
          <Story paragraphs={person.paragraphs} footerQuote={person.footerQuote} footerBy={person.footerBy} />
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col text-white">
      <aside className={`${column} bg-[#0070ba]`}>
        <Rise>
          <header className={`${pad} flex flex-col gap-[5px]`}>
            <h2 className="font-gpn-condensed text-name leading-none uppercase">{person.name}</h2>
            <p className="max-w-[400px] text-role leading-none">{person.role}</p>
          </header>
        </Rise>
        <Rise>
          <Quote>{person.asideQuote}</Quote>
        </Rise>
      </aside>
      <div className={`${column} relative z-10 -mt-8 bg-[#e65907]`}>
        {person.paragraphs.map((paragraph, index) => (
          <Rise key={index}>
            <p className={body}>{paragraph}</p>
          </Rise>
        ))}
        {person.footerQuote ? (
          <Rise>
            <Quote>
              <p>
                <em>{person.footerQuote}</em>
                {person.footerBy ? <span>{person.footerBy}</span> : null}
              </p>
            </Quote>
          </Rise>
        ) : null}
      </div>
    </section>
  );
}

export function NoPhotoSection(person: PlainPerson) {
  const { title } = person;
  const desktop = useDesktopMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const layoutTick = useMotionValue(0);
  const spread = useMotionValue(0);
  const ink = useMotionValue(0);
  const [asideOn, setAsideOn] = useState(false);
  const [storyOn, setStoryOn] = useState(false);
  const push = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const measure = () => {
    const viewW = stickyRef.current?.clientWidth ?? 0;
    const viewH = stickyRef.current?.clientHeight || (typeof window === "undefined" ? 0 : window.innerHeight);
    const titleW = rowRef.current?.scrollWidth ?? 0;
    const titleTravel = Math.max(0, titleW - viewW);
    const hold = Math.round(viewH * 0.12);
    const storyH = storyRef.current?.offsetHeight ?? 0;
    const blueFinal = Math.round(viewW * 0.375);
    const orangeFinal = Math.min(1200, Math.max(0, viewW - blueFinal));
    const storyTravel = Math.max(0, storyH - viewH);
    const tail = Math.max(0, 160 - storyTravel);
    const top = trackRef.current?.getBoundingClientRect().top ?? 0;
    return {
      viewW,
      viewH,
      titleW,
      titleTravel,
      hold,
      blueFinal,
      orangeFinal,
      storyTravel,
      scrolled: Math.max(0, -top),
      total: titleTravel + hold + storyTravel + tail,
    };
  };

  const x = useTransform([scrollYProgress, layoutTick], () => {
    const { titleW, titleTravel, scrolled } = measure();
    if (titleW === 0) return 0;
    return -Math.min(scrolled, titleTravel);
  });
  const blueWidth = useTransform([spread, push, layoutTick], () => {
    const { viewW, blueFinal } = measure();
    return `${Math.round(viewW * spread.get() + (blueFinal - viewW) * push.get())}px`;
  });
  const orangeWidth = useTransform([push, layoutTick], () => {
    return `${Math.round(measure().orangeFinal * push.get())}px`;
  });
  const blueColumn = useTransform(layoutTick, () => `${measure().blueFinal}px`);
  const orangeColumn = useTransform(layoutTick, () => `${measure().orangeFinal}px`);
  const y = useTransform([scrollYProgress, layoutTick, push], ([, , pushV]) => {
    if (Number(pushV) < 0.999) return 0;
    const { titleTravel, hold, storyTravel, scrolled } = measure();
    const storyScrolled = Math.min(storyTravel, Math.max(0, scrolled - titleTravel - hold));
    return -storyScrolled;
  });
  const letterClock = useTransform([scrollYProgress, layoutTick, x], () => scrollYProgress.get());

  useLayoutEffect(() => {
    if (!desktop || window.matchMedia("(max-width: 1023px)").matches) return;
    type Phase = "scroll" | "spread" | "ink" | "push" | "done" | "rewind";
    const gate = () => {
      const { titleTravel, hold } = measure();
      return titleTravel + hold;
    };
    let phase: Phase = "scroll";
    let token = 0;
    let controls: { stop: () => void } | null = null;
    let releaseScroll: (() => void) | null = null;
    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    let revealFrame = 0;

    const clearRevealTimer = () => {
      if (!revealTimer) return;
      clearTimeout(revealTimer);
      revealTimer = null;
    };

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

    const step = (
      value: MotionValue<number>,
      to: number,
      duration: number,
      ease: readonly [number, number, number, number],
      done: () => void,
    ) => {
      const id = ++token;
      controls?.stop();
      controls = animate(value, to, {
        duration,
        ease,
        onComplete: () => {
          if (id !== token) return;
          controls = null;
          done();
        },
      });
    };

    const finish = () => {
      if (phase !== "scroll") return;
      phase = "spread";
      holdScroll();
      step(spread, 1, 0.8, STEP_EASE, () => {
        phase = "ink";
        setAsideOn(true);
        step(ink, 1, 0.55, STEP_EASE, () => {
          phase = "push";
          clearRevealTimer();
          revealTimer = setTimeout(() => {
            if (phase === "rewind" || phase === "scroll") return;
            setStoryOn(true);
          }, STORY_REVEAL_DELAY_MS);
          step(push, 1, 1.15, STEP_EASE, () => {
            phase = "done";
            releaseScroll?.();
          });
        });
      });
    };

    const rewind = () => {
      if (phase === "rewind" || phase === "scroll") return;
      phase = "rewind";
      setAsideOn(false);
      setStoryOn(false);
      clearRevealTimer();
      holdScroll();
      step(push, 0, 0.7, REWIND_EASE, () => {
        step(ink, 0, 0.35, REWIND_EASE, () => {
          step(spread, 0, 0.55, REWIND_EASE, () => {
            releaseScroll?.();
            phase = "scroll";
            if (measure().titleW > 0 && measure().scrolled >= gate()) finish();
          });
        });
      });
    };

    const snapOpen = () => {
      token += 1;
      controls?.stop();
      controls = null;
      releaseScroll?.();
      spread.set(1);
      ink.set(1);
      push.set(1);
      phase = "done";
    };

    if (measure().titleW > 0 && measure().scrolled >= gate()) {
      snapOpen();
      revealFrame = requestAnimationFrame(() => {
        setAsideOn(true);
        setStoryOn(true);
      });
    } else {
      spread.set(0);
      ink.set(0);
      push.set(0);
      revealFrame = requestAnimationFrame(() => {
        setAsideOn(false);
        setStoryOn(false);
      });
    }

    const onScroll = () => {
      const { titleW, scrolled } = measure();
      if (titleW === 0) return;
      const edge = gate();
      if (scrolled >= edge && phase === "scroll") finish();
      if (scrolled < edge - 24 && phase !== "scroll" && phase !== "rewind") rewind();
    };
    const unsubScroll = scrollYProgress.on("change", onScroll);
    const unsubLayout = layoutTick.on("change", () => {
      if (phase !== "scroll") return;
      onScroll();
    });

    return () => {
      token += 1;
      controls?.stop();
      cancelAnimationFrame(revealFrame);
      clearRevealTimer();
      releaseScroll?.();
      unsubScroll();
      unsubLayout();
    };
  }, [desktop, ink, layoutTick, push, scrollYProgress, spread]);

  usePinnedWheel(trackRef, desktop);

  useLayoutEffect(() => {
    if (!desktop) return;
    const apply = () => {
      const { viewH, total } = measure();
      if (trackRef.current && viewH > 0) trackRef.current.style.height = `${viewH + total}px`;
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
  }, [desktop, layoutTick, title]);

  if (!desktop) {
    return (
      <>
        <SectionTitle titleText={title} pullUp={person.pullUp} />
        <MobilePlainStory person={person} />
      </>
    );
  }

  return (
    <section
      ref={trackRef}
      className={`relative min-h-svh ${person.pullUp ? "-mt-[clamp(80px,10.4vw,200px)]" : ""}`}
    >
      <div ref={stickyRef} className="sticky top-0 h-svh w-full overflow-hidden bg-white">
        <motion.div ref={rowRef} className="absolute top-0 left-0 z-10 flex h-svh w-max items-center" style={{ x }}>
          <TitlePhrase text={title} progress={letterClock} rowRef={rowRef} layoutTick={layoutTick} titleRef={titleRef} />
        </motion.div>
        <div className="absolute inset-0 z-20 flex">
          <motion.aside
            className={`h-svh min-w-0 shrink-0 overflow-hidden bg-[#0070ba] text-white ${storyRevealClass(asideOn)}`}
            style={{ width: blueWidth }}
          >
            <motion.div className={`${column} h-svh`} style={{ width: blueColumn }}>
              <Aside name={person.name} role={person.role} asideQuote={person.asideQuote} />
            </motion.div>
          </motion.aside>
          <motion.div
            className={`h-svh min-w-0 shrink-0 overflow-hidden bg-[#e65907] text-white ${storyRevealClass(storyOn)}`}
            style={{ width: orangeWidth }}
          >
            <motion.div ref={storyRef} className={column} style={{ width: orangeColumn, y }}>
              <Story paragraphs={person.paragraphs} footerQuote={person.footerQuote} footerBy={person.footerBy} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
