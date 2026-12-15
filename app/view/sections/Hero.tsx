import heroBg from "@/public/images/hero-bg.jpg";
import Image from "next/image";

export function Hero() {
  return (
    <section className="mx-auto mt-25 flex w-[95%] max-w-[1400px] flex-col gap-0">
      <div className="relative h-[500px] w-full overflow-hidden rounded-t-4xl max-[950px]:aspect-square max-[950px]:h-auto">
        <Image
          src={heroBg}
          alt=""
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[58%_center]"
        />
      </div>
      <hgroup className="flex w-full flex-col items-center gap-2 rounded-b-4xl bg-[#e65907] p-4 text-center">
        <h1 className="animate-hero-title text-balance font-gpn-condensed text-4xl leading-[0.92] text-white uppercase motion-reduce:animate-none max-[950px]:text-2xl">
          Первая смена
        </h1>
        <p className="animate-hero-lead max-w-[500px] text-xl leading-[1.15] text-white motion-reduce:animate-none max-[950px]:text-base">
          Как молодые электромонтеры начинают карьеру в&nbsp;нефтяной отрасли
        </p>
      </hgroup>
    </section>
  );
}
