import type { StaticImageData } from "next/image";

export type PlacedImage = StaticImageData & { file: string };

export function placed(image: StaticImageData, file: string): PlacedImage {
  return { ...image, file };
}

// Cover crop. Focus is 0..1 and matches CSS object-position percentages:
// the point at that fraction of the source lands on the same fraction of the frame.
export function coverCrop(
  sourceW: number,
  sourceH: number,
  targetW: number,
  targetH: number,
  focusX = 0.5,
  focusY = 0.5,
): { left: number; top: number; width: number; height: number; outW: number; outH: number } {
  const ratio = targetW / targetH;
  let width = sourceW;
  let height = sourceH;
  if (sourceW / sourceH > ratio) {
    width = Math.round(sourceH * ratio);
  } else {
    height = Math.round(sourceW / ratio);
  }
  width = Math.max(1, Math.min(sourceW, width));
  height = Math.max(1, Math.min(sourceH, height));
  const left = Math.max(0, Math.min(sourceW - width, Math.round((sourceW - width) * focusX)));
  const top = Math.max(0, Math.min(sourceH - height, Math.round((sourceH - height) * focusY)));
  const scale = Math.min(1, targetW / width, targetH / height);
  return {
    left,
    top,
    width,
    height,
    outW: Math.max(1, Math.round(width * scale)),
    outH: Math.max(1, Math.round(height * scale)),
  };
}

// Tall phone, short phone, tablet, square, then landscape.
// Snap picks the first ratio at least as wide as the frame, so a resize inside
// one bucket keeps the same crop and only trims the sides.
export const COVER_ASPECTS = [
  { key: "1x2", w: 1, h: 2 },
  { key: "2x3", w: 2, h: 3 },
  { key: "3x4", w: 3, h: 4 },
  { key: "1x1", w: 1, h: 1 },
  { key: "5x4", w: 5, h: 4 },
  { key: "3x2", w: 3, h: 2 },
  { key: "2x1", w: 2, h: 1 },
] as const;

export const COVER_WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840] as const;

export type CoverAspectKey = (typeof COVER_ASPECTS)[number]["key"];

export function snapAspectKey(ratio: number): CoverAspectKey {
  const found = COVER_ASPECTS.find((item) => item.w / item.h >= ratio - 1e-6);
  return (found ?? COVER_ASPECTS[COVER_ASPECTS.length - 1]).key;
}

export function coverSrc(file: string, aspect: string, focusX: number, focusY: number) {
  const slug = file
    .replace(/^\//, "")
    .replace(/^images\/peoples\//, "")
    .replace(/\.(jpe?g|png|webp)$/i, "")
    .replaceAll("/", "-");
  return `/covers/${slug}-${aspect}-${Math.round(focusX * 1000)}-${Math.round(focusY * 1000)}.webp`;
}

// Every crop the page can ask for. The static build writes these files.
export const COVER_SOURCES: { file: string; focus: readonly (readonly [number, number])[] }[] = [
  { file: "/images/peoples/lavruhin/main.jpg", focus: [[0.7, 0.5], [0.55, 0.5]] },
  { file: "/images/peoples/lavruhin/1.jpg", focus: [[0.5, 0.5]] },
  { file: "/images/peoples/multanov/main.jpg", focus: [[0.7, 0.5], [0.4, 0.5]] },
  { file: "/images/peoples/multanov/1.jpg", focus: [[0.5, 0]] },
  { file: "/images/peoples/podchuvalov/main.jpg", focus: [[1, 0.5], [0.85, 0.5]] },
  { file: "/images/peoples/panteleev.jpg", focus: [[0.5, 0.2]] },
  { file: "/images/peoples/shishkina.jpg", focus: [[0.5, 0.15]] },
];

export function coverVariant(
  sourceW: number,
  sourceH: number,
  key: string,
  width: number,
  widths: readonly number[] = COVER_WIDTHS,
) {
  const aspect = COVER_ASPECTS.find((item) => item.key === key);
  const ladder = [...widths].filter((item) => item > 0).sort((a, b) => a - b);
  if (!aspect || !Number.isFinite(width) || width <= 0 || sourceW < 1 || sourceH < 1 || ladder.length === 0) {
    return null;
  }
  const maxW = Math.min(sourceW, Math.max(1, Math.round((sourceH * aspect.w) / aspect.h)));
  const stepped = ladder.find((item) => item >= width) ?? ladder[ladder.length - 1];
  const w = Math.min(stepped, maxW);
  const h = Math.max(1, Math.round((w * aspect.h) / aspect.w));
  return { key: aspect.key, w, h };
}

export function coverFocus(className = ""): { x: number; y: number } {
  const arbitrary = className.match(/object-\[([^\]]+)\]/);
  if (arbitrary) {
    const [x, y = "center"] = arbitrary[1].split("_");
    return { x: axis(x), y: axis(y) };
  }
  let x = 0.5;
  let y = 0.5;
  if (className.includes("object-left")) x = 0;
  if (className.includes("object-right")) x = 1;
  if (className.includes("object-top")) y = 0;
  if (className.includes("object-bottom")) y = 1;
  return { x, y };
}

function axis(token: string): number {
  if (token === "left" || token === "top") return 0;
  if (token === "right" || token === "bottom") return 1;
  if (token === "center") return 0.5;
  const percent = /^(\d+(?:\.\d+)?)%$/.exec(token);
  if (!percent) return 0.5;
  return Math.min(1, Math.max(0, Number(percent[1]) / 100));
}
