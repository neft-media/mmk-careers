import heroBg from "@/public/images/bg-light.jpg";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative mx-auto mt-25 flex h-[500px] w-[95%] max-w-[1400px] items-center justify-center overflow-hidden rounded-4xl px-[clamp(20px,2.72vw,52px)]">
      <Image
        src={heroBg}
        alt=""
        fill
        preload
        sizes="100vw"
        placeholder="blur"
        className="object-cover object-[58%_center]"
      />
      <hgroup className="relative flex max-w-[1600px] flex-col items-center gap-4 text-center max-[1200px]:gap-8 max-[950px]:gap-6">
        <h1 className="animate-hero-title text-balance font-gpn-condensed text-6xl leading-[0.92] text-[#004077] uppercase motion-reduce:animate-none max-[1200px]:text-6xl max-[950px]:text-4xl">
          Современные технологии и&nbsp;уверенность в&nbsp;будущем
        </h1>
        <p className="animate-hero-lead max-w-[500px] text-2xl leading-[1.15] text-[#004077] motion-reduce:animate-none max-[950px]:text-xl">
          Как молодые электромонтеры начинают карьеру в&nbsp;нефтяной отрасли
        </p>
      </hgroup>
    </section>
  );
}
