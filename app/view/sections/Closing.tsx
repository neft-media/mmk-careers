import { GrowTitle } from "@/app/view/ui/GrowTitle";
import { Prose } from "@/app/view/sections/Prose";

export function Closing() {
  return (
    <section className="text-air-tall flex flex-col gap-[clamp(28px,3.125vw,60px)] min-[769px]:pb-[clamp(80px,10.4vw,200px)]">
      <GrowTitle>Верный выбор</GrowTitle>
      <Prose>
        <p>
            У&nbsp;каждого из&nbsp;четырех героев был свой путь в&nbsp;профессию. Но&nbsp;все четверо говорят о&nbsp;важности выбора и&nbsp;отмечают, что не&nbsp;ошиблись. Сегодня современный рабочий&nbsp;&mdash; это человек, имеющий качественное образование, разбирающийся в&nbsp;новых технологиях и&nbsp;сложных процессах, готовый развиваться в&nbsp;своем деле.
        </p>
        <p>
          Колледж дает основу, производство помогает применить знания, а&nbsp;наставничество и&nbsp;поддержка компании дают возможность уверенно выстраивать собственный карьерный трек.
        </p>
      </Prose>
    </section>
  );
}
