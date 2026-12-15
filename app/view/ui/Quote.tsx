import { cn } from "@/app/shared/css";
import QuoteIcon from "@/public/icons/quote.svg";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

function hasText(value: ReactNode) {
  return value != null && value !== false && value !== "";
}

export function Quote({
  children,
  className,
  image,
  imageAlt,
  name,
  caption,
}: {
  children: ReactNode;
  className?: string;
  image?: StaticImageData;
  imageAlt?: string;
  name?: ReactNode;
  caption?: ReactNode;
}) {
  const aside = Boolean(image) && (hasText(name) || hasText(caption));
  const resolvedAlt =
    imageAlt?.trim() ||
    [name, caption].find(
      (value): value is string => typeof value === "string" && value !== "",
    ) ||
    "";

  return (
    <div
      data-reveal
      className={cn(
        "rounded-4xl border border-[#0070ba]/30 py-8 pl-8",
        aside
          ? "flex gap-6 pr-0 max-[950px]:flex-col max-[950px]:pr-8"
          : "pr-8",
        className,
      )}
    >
      <div className={aside ? "min-w-0 flex-1" : undefined}>
        <QuoteIcon
          aria-hidden
          className="h-auto w-12 fill-current text-[#0070ba]/40"
        />
        <blockquote className="mt-4 italic">{children}</blockquote>
      </div>
      {aside && image ? (
        <figure className="flex w-62.5 flex-col items-center gap-2 pr-8 text-center max-[950px]:w-full max-[950px]:pr-0">
            <Image
              src={image}
              alt={resolvedAlt}
              sizes="150px"
              placeholder="blur"
              className="block h-37.5 w-37.5 rounded-full object-cover"
            />
          <figcaption className="w-full max-w-62.5 text-base leading-tight not-italic">
            {hasText(name) ? <span className="block font-gpn-condensed text-lg uppercase">{name},</span> : null}
            {hasText(caption) ? <span className="block">{caption}</span> : null}
          </figcaption>
        </figure>
      ) : null}
    </div>
  );
}
