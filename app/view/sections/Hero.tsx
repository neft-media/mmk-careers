"use client";

import Logo from "@/public/logo.svg";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spring = { stiffness: 140, damping: 22, mass: 0.35 };
  const shiftX = useTransform(useSpring(pointerX, spring), (value) => value * 36);
  const shiftY = useTransform(useSpring(pointerY, spring), (value) => value * 22);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = sectionRef.current?.getBoundingClientRect();
    if (!bounds) return;
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex h-svh items-end overflow-hidden bg-gradient-to-r from-[#004077] to-[#0097d8] px-[clamp(20px,2.72vw,52px)] py-[clamp(40px,5.2vw,100px)]"
    >
      <motion.div
        className="pointer-events-none absolute top-[28.4%] left-[48%] hidden aspect-[899/466] w-[min(46.8vw,899px)] min-[1100px]:block"
        style={{ x: shiftX, y: shiftY }}
      >
        <Logo aria-hidden className="h-full w-full" />
      </motion.div>
      <div className="relative flex h-full w-full flex-col justify-between text-white">
        <h1 className="max-w-[1815px] font-gpn-condensed text-hero leading-none uppercase motion-safe:animate-hero-title">
          Современные технологии и&nbsp;уверенность в&nbsp;будущем
        </h1>
        <div className="flex min-h-0 w-full flex-1 items-center justify-end min-[1100px]:hidden">
          <Logo aria-hidden className="h-auto max-h-full w-[min(78%,440px)]" />
        </div>
        <p className="max-w-[800px] text-lead leading-none motion-safe:animate-hero-lead">
          Как молодые электромонтеры начинают карьеру в&nbsp;нефтяной отрасли
        </p>
      </div>
    </section>
  );
}
