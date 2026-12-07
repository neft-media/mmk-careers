"use client";

import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { getLenis, setLenis } from "@/app/shared/lenis";

function scrollToTop() {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

function detectTrackpad() {
  return new Promise<boolean>((resolve) => {
    let settled = false;
    let count = 0;
    const stamps: number[] = [];

    const finish = (isTrackpad: boolean) => {
      if (settled) return;
      settled = true;
      window.removeEventListener("wheel", onWheel, true);
      resolve(isTrackpad);
    };

    const onWheel = (event: WheelEvent) => {
      count += 1;
      stamps.push(event.timeStamp);
      if (count < 10) return;
      const span = stamps[stamps.length - 1] - stamps[0];
      finish(span > 0 && (count / span) * 1000 > 50);
    };

    window.addEventListener("wheel", onWheel, { passive: true, capture: true });
    window.setTimeout(() => {
      if (count === 0) {
        finish(false);
        return;
      }
      const span = stamps[stamps.length - 1] - stamps[0];
      finish(span > 0 && (count / span) * 1000 > 50);
    }, 2000);
  });
}

function SmoothScrollPathname() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      if (window.location.pathname !== pathname) popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [pathname]);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (popped.current) {
      popped.current = false;
      return;
    }
    scrollToTop();
  }, [pathname]);

  return null;
}

export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    let lenis: Lenis | null = null;
    let frame = 0;
    let cancelled = false;

    const destroy = () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
      setLenis(null);
    };

    const setup = () => {
      if (lenis || media.matches) return;

      lenis = new Lenis({
        lerp: 0.065,
        orientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        autoRaf: false,
      });
      setLenis(lenis);

      const tick = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);

      detectTrackpad().then((isTrackpad) => {
        if (cancelled || !lenis) return;
        lenis.options.lerp = isTrackpad ? 0.065 : 0.045;
      });
    };

    const onChange = () => {
      if (media.matches) destroy();
      else setup();
    };

    onChange();
    media.addEventListener("change", onChange);

    return () => {
      cancelled = true;
      media.removeEventListener("change", onChange);
      destroy();
    };
  }, []);

  return (
    <Suspense fallback={null}>
      <SmoothScrollPathname />
    </Suspense>
  );
}
