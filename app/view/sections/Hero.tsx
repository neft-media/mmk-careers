import heroBg from "@/public/images/hero-bg.jpg";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex h-svh items-center justify-center overflow-hidden px-[clamp(20px,2.72vw,52px)]">
      <Image
        src={heroBg}
        alt=""
        fill
        preload
        sizes="100vw"
        placeholder="blur"
        className="object-cover object-[58%_center]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(140px,28vh,320px)] bg-gradient-to-b from-transparent to-white"
      />
      <hgroup className="relative flex max-w-[1600px] flex-col items-center gap-12 text-center max-[1200px]:gap-8 max-[950px]:gap-6">
        <h1 className="animate-hero-title text-balance font-gpn-condensed text-8xl leading-[0.92] text-[#004077] uppercase motion-reduce:animate-none max-[1200px]:text-6xl max-[950px]:text-4xl">
          Современные технологии и&nbsp;уверенность в&nbsp;будущем
        </h1>
        <p className="animate-hero-lead max-w-[800px] text-4xl leading-[1.15] text-[#004077] motion-reduce:animate-none max-[1200px]:text-3xl max-[950px]:text-2xl">
          Как молодые электромонтеры начинают карьеру в&nbsp;нефтяной отрасли
        </p>
      </hgroup>
    </section>
  );
}
