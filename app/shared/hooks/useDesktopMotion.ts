"use client";

import { useLayoutEffect, useState } from "react";

export function useDesktopMotion() {
  const [desktop, setDesktop] = useState(true);

  useLayoutEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setDesktop(wide.matches && !reduce.matches);
    apply();
    wide.addEventListener("change", apply);
    reduce.addEventListener("change", apply);
    return () => {
      wide.removeEventListener("change", apply);
      reduce.removeEventListener("change", apply);
    };
  }, []);

  return desktop;
}
