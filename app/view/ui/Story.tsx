import QuoteIcon from "@/public/icons/quote.svg";
import type { ReactNode } from "react";
import type { PlacedImage } from "@/app/model/coverCrop";
import { CoverImage } from "@/app/view/ui/CoverImage";

const bodyClass =
  "px-[clamp(20px,3.125vw,60px)] text-body leading-[1.33]";

export function StoryQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="flex flex-col gap-[20px] border-y border-white/40 px-[clamp(20px,3.125vw,60px)] py-[clamp(24px,2.08vw,40px)]">
      <QuoteIcon aria-hidden className="h-auto w-[48.3114px] shrink-0 fill-current text-white/40" />
      <div className="text-body leading-[1.33]">{children}</div>
    </blockquote>
  );
}

export function StoryPortrait({
  src,
  alt,
  className = "object-cover",
}: {
  src: PlacedImage;
  alt: string;
  className?: string;
}) {
  return (
    <CoverImage
      image={src}
      alt={alt}
      frameClassName="relative h-[560px] w-full"
      className={className}
      sizes="(min-width: 1024px) 50vw, 100vw"
    />
  );
}

export function Story({
  name,
  role,
  children,
}: {
  name: string;
  role: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col gap-[clamp(28px,3.125vw,60px)] bg-[#e65907] py-[clamp(48px,5.2vw,100px)] text-white">
      <header className="flex flex-col gap-[5px] px-[clamp(20px,3.125vw,60px)]">
        <h3 className="font-gpn-condensed text-name leading-none uppercase">
          {name}
        </h3>
        <p className="max-w-[400px] text-role leading-none">{role}</p>
      </header>
      {children}
    </article>
  );
}

export function StoryBody({ children }: { children: ReactNode }) {
  return <p className={bodyClass}>{children}</p>;
}
