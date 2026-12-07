import Lenis from "lenis";

let instance: Lenis | null = null;

export function getLenis() {
  return instance;
}

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function scrollByY(delta: number) {
  const lenis = getLenis();
  if (!lenis) {
    window.scrollBy(0, delta);
    return;
  }
  lenis.scrollTo(lenis.targetScroll + delta);
}
