"use client";

import { scrollByY } from "@/app/shared/lenis";
import { useEffect, type RefObject } from "react";

export function usePinnedWheel(
  trackRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    if (!enabled) return;
    const track = trackRef.current;
    if (!track) return;

    const isPinned = () => {
      const rect = track.getBoundingClientRect();
      return rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
    };

    const onWheel = (event: WheelEvent) => {
      if (!isPinned() || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      scrollByY(event.deltaX);
    };

    let lastX = 0;
    let originX = 0;
    let originY = 0;
    let axis: "x" | "y" | null = null;

    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch || !isPinned()) return;
      originX = lastX = touch.clientX;
      originY = touch.clientY;
      axis = null;
    };

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      if (axis === null) {
        const dx = touch.clientX - originX;
        const dy = touch.clientY - originY;
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        axis = Math.abs(dx) > Math.abs(dy) && originX >= 24 ? "x" : "y";
      }
      if (axis !== "x" || !isPinned()) return;
      event.preventDefault();
      scrollByY(lastX - touch.clientX);
      lastX = touch.clientX;
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchmove", onTouchMove);
    };
  }, [enabled, trackRef]);
}
