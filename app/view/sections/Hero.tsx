import heroBg from "@/public/images/hero-bg.jpg";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden px-[clamp(20px,2.72vw,52px)]">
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
      <hgroup className="relative flex flex-col items-center gap-12 max-w-[1600px] text-center">
        <h1 className="text-8xl font-gpn-condensed leading-[0.92] text-[#004077] uppercase">
          Современные технологии и&nbsp;уверенность в&nbsp;будущем
        </h1>
        <p className="max-w-[800px] text-4xl leading-[1.15] text-[#004077]">
          Как молодые электромонтеры начинают карьеру в&nbsp;нефтяной отрасли
        </p>
      </hgroup>
    </section>
  );
}
