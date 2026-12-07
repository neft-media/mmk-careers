"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { coverFocus, coverSrc, snapAspectKey, type PlacedImage } from "@/app/shared/coverCrop";

export function CoverImage({
  image,
  alt,
  className = "object-cover",
  frameClassName,
  sizes = "100vw",
  narrowRight = 0,
}: {
  image: PlacedImage;
  alt: string;
  className?: string;
  frameClassName: string;
  sizes?: string;
  narrowRight?: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ aspect: string; width: number } | null>(null);
  const base = coverFocus(className);
  const narrow = box != null && box.width <= 768;
  const focus = {
    x: Math.min(1, Math.max(0, base.x - (narrow ? narrowRight : 0))),
    y: base.y,
  };

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const apply = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width < 2 || height < 2) return;
      const aspect = snapAspectKey(width / height);
      const narrowFrame = width <= 768;
      setBox((prev) =>
        prev && prev.aspect === aspect && (prev.width <= 768) === narrowFrame ? prev : { aspect, width },
      );
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={frameClassName} ref={frame}>
      {box ? (
        <Image
          src={coverSrc(image.file, box.aspect, focus.x, focus.y)}
          alt={alt}
          fill
          sizes={sizes}
          className={className}
          style={{ objectPosition: `${focus.x * 100}% ${focus.y * 100}%` }}
          {...(image.blurDataURL
            ? { placeholder: "blur" as const, blurDataURL: image.blurDataURL }
            : {})}
        />
      ) : image.blurDataURL ? (
        <img alt="" aria-hidden src={image.blurDataURL} className={`absolute inset-0 h-full w-full ${className}`} />
      ) : null}
    </div>
  );
}
