"use client";

import type { PlainPerson } from "@/app/model/people/people";
import { useDesktopMotion } from "@/app/shared/hooks/useDesktopMotion";
import { usePinnedWheel } from "@/app/shared/hooks/usePinnedWheel";
import { getLenis } from "@/app/shared/lenis";
import { TitlePhrase } from "@/app/view/sections/HorizontalTitle";
import { SectionTitle } from "@/app/view/sections/SectionTitle";
import { GrowTitle } from "@/app/view/ui/GrowTitle";
import QuoteIcon from "@/public/icons/quote.svg";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

const STEP_EASE = [0.22, 0.7, 0.2, 1] as const;
const REWIND_EASE = [0.45, 0, 0.2, 1] as const;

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
      <div className="text-body leading-[1.33] italic">{children}</div>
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
      {asideQuote ? <Quote>{asideQuote}</Quote> : null}
    </>
  );
}

function Story({
  paragraphs,
  footerQuote,
  footerBy,
  leadQuote,
}: Pick<PlainPerson, "paragraphs" | "footerQuote" | "footerBy"> & { leadQuote?: ReactNode }) {
  return (
    <>
      {leadQuote ? <Quote>{leadQuote}</Quote> : null}
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={body}>
          {paragraph}
        </p>
      ))}
      {footerQuote ? (
        <Quote>
          <p>
            <em>{footerQuote}</em>
            {footerBy ? <span className="not-italic">{footerBy}</span> : null}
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

  if (person.blockTitle) {
    const name = (
      <header className={`${pad} flex flex-col gap-[5px]`}>
        <h2 className="font-gpn-condensed text-name leading-none uppercase">{person.name}</h2>
        <p className="max-w-[400px] text-role leading-none">{person.role}</p>
      </header>
    );
    const quote = <Quote>{person.asideQuote}</Quote>;
    return (
      <section className={`${column} bg-[#e65907] text-white`}>
        {reduce ? name : <Rise>{name}</Rise>}
        {reduce ? quote : <Rise>{quote}</Rise>}
        {person.paragraphs.map((paragraph, index) => {
          const text = <p className={body}>{paragraph}</p>;
          return reduce ? <div key={index}>{text}</div> : <Rise key={index}>{text}</Rise>;
        })}
        {person.footerQuote ? (
          reduce ? (
            <Quote>
              <p>
                <em>{person.footerQuote}</em>
                {person.footerBy ? <span className="not-italic">{person.footerBy}</span> : null}
              </p>
            </Quote>
          ) : (
            <Rise>
              <Quote>
                <p>
                  <em>{person.footerQuote}</em>
                  {person.footerBy ? <span className="not-italic">{person.footerBy}</span> : null}
                </p>
              </Quote>
            </Rise>
          )
        ) : null}
      </section>
    );
  }

  const name = (
    <header className={`${pad} flex flex-col gap-[5px]`}>
      <h2 className="font-gpn-condensed text-name leading-none uppercase">{person.name}</h2>
      <p className="max-w-[400px] text-role leading-none">{person.role}</p>
    </header>
  );

  if (reduce) {
    return (
      <section className={`${column} bg-[#e65907] text-white`}>
        {name}
        <Story paragraphs={person.paragraphs} footerQuote={person.footerQuote} footerBy={person.footerBy} leadQuote={person.asideQuote} />
      </section>
    );
  }

  return (
    <section className={`${column} bg-[#e65907] text-white`}>
      <Rise>{name}</Rise>
      <Rise>
        <Quote>{person.asideQuote}</Quote>
      </Rise>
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
                {person.footerBy ? <span className="not-italic">{person.footerBy}</span> : null}
              </p>
            </Quote>
          </Rise>
        ) : null}
    </section>
  );
}

export function NoPhotoSection(person: PlainPerson) {
  const { title } = person;
  const desktop = useDesktopMotion();
  const showFull = desktop;
  const trackRef = useRef<HTMLElement>(null);
  const titleTrackRef = useRef<HTMLDivElement>(null);
  const titlePinRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const layoutTick = useMotionValue(0);
  const spread = useMotionValue(0);
  const slide = useMotionValue(0);
  const ink = useMotionValue(0);
  const [asideOn, setAsideOn] = useState(false);
  const [storyOn, setStoryOn] = useState(false);
  const push = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: showFull ? trackRef : undefined,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: titleEnter } = useScroll({
    target: showFull ? trackRef : undefined,
    offset: ["start end", "end end"],
  });

  const measure = () => {
    const viewW = stickyRef.current?.clientWidth ?? 0;
    const viewH = stickyRef.current?.clientHeight || (typeof window === "undefined" ? 0 : window.innerHeight);
    const titleW = person.blockTitle ? 0 : (rowRef.current?.scrollWidth ?? 0);
    const titleTravel = person.blockTitle ? 0 : Math.max(0, titleW - viewH);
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

  const x = useTransform([scrollYProgress, titleEnter, layoutTick], () => {
    const { viewW, viewH, titleW } = measure();
    const top = trackRef.current?.getBoundingClientRect().top ?? viewH;
    if (titleW === 0 || viewW === 0) return viewW;
    const lead = Math.round(Math.min(88, Math.max(48, viewH * 0.07)));
    const moved = Math.min(titleW, Math.max(0, viewH - top - lead));
    return viewW - moved;
  });
  const frameWidth = useTransform(layoutTick, () => `${stickyRef.current?.clientWidth ?? 0}px`);
  const titleClip = useTransform([slide, layoutTick], () => `inset(0 ${slide.get() * 100}% 0 0)`);
  const contentX = useTransform([slide, layoutTick], () => (stickyRef.current?.clientWidth ?? 0) * (1 - slide.get()));
  const blueWidth = useTransform([spread, layoutTick], () => {
    const { viewW } = measure();
    return `${Math.round(viewW * spread.get())}px`;
  });
  const orangeWidth = useTransform([push, layoutTick], () => {
    return `${Math.round(measure().orangeFinal * push.get())}px`;
  });
  const blueColumn = useTransform(layoutTick, () => `${measure().blueFinal}px`);
  const orangeColumn = useTransform(layoutTick, () => `${measure().orangeFinal}px`);
  const y = useTransform([scrollYProgress, layoutTick, push], ([, , pushV]) => {
    if (!person.blockTitle && Number(pushV) < 0.999) return 0;
    const { titleTravel, hold, storyTravel, scrolled } = measure();
    const storyScrolled = Math.min(storyTravel, Math.max(0, scrolled - titleTravel - hold));
    return -storyScrolled;
  });
  const letterClock = useTransform([titleEnter, layoutTick, x], () => titleEnter.get());

  useLayoutEffect(() => {
    if (!showFull || (person.blockTitle && window.matchMedia("(max-width: 1023px)").matches)) return;
    type Phase = "scroll" | "spread" | "push" | "done" | "rewind";
    const gate = () => {
      const { titleTravel, hold } = measure();
      return titleTravel + hold;
    };
    let phase: Phase = "scroll";
    let token = 0;
    let controls: { stop: () => void } | null = null;
    let pushControls: { stop: () => void } | null = null;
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
      const id = ++token;
      controls?.stop();
      if (person.blockTitle) {
        setAsideOn(true);
        clearRevealTimer();
        revealTimer = setTimeout(() => {
          if (id !== token) return;
          revealTimer = null;
          setStoryOn(true);
        }, 320);
        controls = animate(slide, 1, {
          duration: 0.85,
          ease: STEP_EASE,
          onComplete: () => {
            if (id !== token) return;
            controls = null;
            phase = "done";
            releaseScroll?.();
          },
        });
        return;
      }
      setAsideOn(true);
      let pushStarted = false;
      const startPush = () => {
        if (pushStarted || id !== token || phase === "rewind" || phase === "scroll") return;
        pushStarted = true;
        phase = "push";
        setStoryOn(true);
        ink.set(1);
        pushControls?.stop();
        pushControls = animate(push, 1, {
          duration: 0.95,
          ease: STEP_EASE,
          onComplete: () => {
            if (id !== token || phase !== "push") return;
            pushControls = null;
            phase = "done";
            releaseScroll?.();
          },
        });
      };
      const { viewW, orangeFinal } = measure();
      const firstDuration = orangeFinal > 0 ? (0.275 * viewW) / (2 * orangeFinal) : 0.14;
      const secondDuration = firstDuration * 0.5;
      const totalDuration = firstDuration + secondDuration;
      const split = firstDuration / totalDuration;
      const joinSlope = (1 - split) / split;
      controls = animate(spread, 1, {
        duration: totalDuration,
        ease: (time) => {
          if (time <= split) return (time / split) * 0.5;
          const along = (time - split) / (1 - split);
          const accelerated = joinSlope * along + (1 - joinSlope) * along * along;
          return 0.5 + 0.5 * accelerated;
        },
        onComplete: () => {
          if (id !== token) return;
          controls = null;
          startPush();
        },
      });
    };

    const rewind = () => {
      if (phase === "rewind" || phase === "scroll") return;
      phase = "rewind";
      setAsideOn(false);
      setStoryOn(false);
      clearRevealTimer();
      holdScroll();
      pushControls?.stop();
      pushControls = null;
      if (person.blockTitle) {
        const id = ++token;
        controls?.stop();
        controls = animate(slide, 0, {
          duration: 0.6,
          ease: REWIND_EASE,
          onComplete: () => {
            if (id !== token) return;
            controls = null;
            releaseScroll?.();
            phase = "scroll";
            if (measure().viewW > 0 && measure().scrolled >= gate()) finish();
          },
        });
        return;
      }
      step(push, 0, 0.58, REWIND_EASE, () => {
        ink.set(0);
        step(spread, 0, 0.45, REWIND_EASE, () => {
          releaseScroll?.();
          phase = "scroll";
          if ((person.blockTitle || measure().titleW > 0) && measure().scrolled >= gate()) finish();
        });
      });
    };

    const snapOpen = () => {
      token += 1;
      controls?.stop();
      pushControls?.stop();
      controls = null;
      pushControls = null;
      releaseScroll?.();
      spread.set(1);
      slide.set(person.blockTitle ? 1 : 0);
      ink.set(1);
      push.set(1);
      phase = "done";
    };

    if (measure().viewW > 0 && (person.blockTitle || measure().titleW > 0) && measure().scrolled >= gate()) {
      snapOpen();
      revealFrame = requestAnimationFrame(() => {
        setAsideOn(true);
        setStoryOn(true);
      });
    } else {
      spread.set(0);
      slide.set(0);
      ink.set(0);
      push.set(0);
      revealFrame = requestAnimationFrame(() => {
        setAsideOn(false);
        setStoryOn(false);
      });
    }

    const onScroll = () => {
      const { titleW, viewW, scrolled } = measure();
      if (viewW === 0) return;
      if (!person.blockTitle && titleW === 0) return;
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
      pushControls?.stop();
      cancelAnimationFrame(revealFrame);
      clearRevealTimer();
      releaseScroll?.();
      unsubScroll();
      unsubLayout();
    };
  }, [ink, layoutTick, person.blockTitle, push, scrollYProgress, showFull, slide, spread]);

  usePinnedWheel(trackRef, showFull);

  useLayoutEffect(() => {
    if (!showFull) return;
    const apply = () => {
      const { viewH, titleW, total } = measure();
      const titleH = titleRef.current?.offsetHeight ?? 0;
      const stickTop = Math.max(0, (viewH - titleH) / 2);
      const titleLead = Math.round(Math.min(88, Math.max(48, viewH * 0.07)));
      const titleTrack = person.blockTitle || titleW === 0 ? 0 : titleLead + stickTop + titleH + Math.max(0, titleW - viewH);
      if (trackRef.current && viewH > 0) trackRef.current.style.height = `${viewH + total}px`;
      if (titleTrackRef.current) {
        titleTrackRef.current.style.height = `${titleTrack}px`;
        titleTrackRef.current.style.paddingTop = `${titleLead}px`;
      }
      if (titlePinRef.current) titlePinRef.current.style.top = `${stickTop}px`;
      if (stickyRef.current) stickyRef.current.style.marginTop = `${-titleTrack}px`;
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
  }, [layoutTick, showFull, title]);

  const adaptiveBlock = person.blockTitle ? (
    <div className="min-[1024px]:hidden bg-white">
      <section className="flex h-[50svh] shrink-0 items-center justify-center">
        <GrowTitle className="px-0 text-center text-[#0070ba] min-[769px]:px-6 min-[1200px]:px-0">
          {title}
        </GrowTitle>
      </section>
      <div className="-mt-px">
        <MobilePlainStory person={person} />
      </div>
    </div>
  ) : null;

  const pullUpClass = person.pullUp ? "-mt-[clamp(80px,10.4vw,200px)]" : undefined;

  if (!showFull) {
    return (
      <div className={`w-full min-w-0 max-w-full ${pullUpClass ?? ""}`}>
        {adaptiveBlock ?? (
          <>
            <SectionTitle titleText={title} />
            <div className="-mt-[30svh]">
              <MobilePlainStory person={person} />
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`w-full min-w-0 max-w-full ${pullUpClass ?? ""}`}>
      {adaptiveBlock}
      <div className={person.blockTitle ? "max-[1023px]:hidden" : undefined}>
      <section ref={trackRef} className="relative min-h-svh w-full min-w-0 max-w-full">
      {person.blockTitle ? null : (
      <div ref={titleTrackRef} className="w-full min-w-0 max-w-full">
        <div ref={titlePinRef} className="sticky z-10 w-full overflow-x-clip">
          <motion.div ref={rowRef} className="w-max" style={{ x }}>
            <TitlePhrase text={title} progress={letterClock} rowRef={rowRef} layoutTick={layoutTick} titleRef={titleRef} />
          </motion.div>
        </div>
      </div>
      )}
      <div ref={stickyRef} className={`sticky top-0 z-20 h-svh w-full overflow-hidden ${person.blockTitle ? "bg-white" : ""}`}>
        <div className="absolute inset-0">
          {person.blockTitle ? (
            <>
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-white"
              style={{ width: frameWidth, clipPath: titleClip }}
            >
              <GrowTitle className="px-0 text-center text-[#0070ba] min-[769px]:px-6 min-[1200px]:px-0">
                {title}
              </GrowTitle>
            </motion.div>
            <motion.div className="absolute inset-y-0 left-0 z-10 flex h-svh" style={{ x: contentX }}>
              <motion.div
                className={`h-svh shrink-0 overflow-hidden bg-[#0070ba] text-white ${storyRevealClass(asideOn)}`}
                style={{ width: blueColumn }}
              >
                <motion.div className={`${column} h-svh`} style={{ width: blueColumn }}>
                  <Aside name={person.name} role={person.role} asideQuote={person.asideQuote} />
                </motion.div>
              </motion.div>
              <motion.div
                className={`relative h-svh shrink-0 overflow-hidden bg-[#e65907] text-white ${storyRevealClass(storyOn)}`}
                style={{ width: orangeColumn }}
              >
                <motion.div ref={storyRef} className={`${column} absolute top-0 left-0 min-h-svh`} style={{ width: orangeColumn, y }}>
                  <Story paragraphs={person.paragraphs} footerQuote={person.footerQuote} footerBy={person.footerBy} />
                </motion.div>
              </motion.div>
            </motion.div>
            </>
          ) : (
          <>
          <motion.aside
            className={`absolute top-0 left-0 z-0 h-svh overflow-hidden bg-[#0070ba] text-white ${storyRevealClass(asideOn)}`}
            style={{ width: blueWidth }}
          >
            <motion.div className={`${column} h-svh`} style={{ width: blueColumn }}>
              <Aside name={person.name} role={person.role} asideQuote={person.asideQuote} />
            </motion.div>
          </motion.aside>
          <motion.div
            className={`absolute top-0 right-0 z-10 h-svh overflow-hidden bg-[#e65907] text-white ${storyRevealClass(storyOn)}`}
            style={{ width: orangeWidth }}
          >
            <motion.div ref={storyRef} className={`${column} absolute top-0 right-0`} style={{ width: orangeColumn, y }}>
              <Story paragraphs={person.paragraphs} footerQuote={person.footerQuote} footerBy={person.footerBy} />
            </motion.div>
          </motion.div>
          </>
          )}
        </div>
      </div>
    </section>
      </div>
    </div>
  );
}
