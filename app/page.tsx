import { people } from "@/app/model/people/people";
import { Closing } from "@/app/view/sections/Closing";
import { Hero } from "@/app/view/sections/Hero";
import { NoPhotoSection } from "@/app/view/sections/NoPhotoSection";
import { PartnershipSection } from "@/app/view/sections/PartnershipSection";
import { PercentSection } from "@/app/view/sections/PercentSection";
import { PhotoStorySection } from "@/app/view/sections/PhotoStorySection";
import { Prose } from "@/app/view/sections/Prose";
import { GrowTitle } from "@/app/view/ui/GrowTitle";
import { PersonStory } from "@/app/view/ui/PersonStory";

export default function Home() {
  return (
    <main className="flex flex-col gap-[clamp(80px,10.4vw,200px)] bg-white">
      <Hero />
      <Prose className="text-air">
        <p>
          Добыча нефти&nbsp;&mdash; задача со&nbsp;множеством слагаемых: от&nbsp;геологоразведки до&nbsp;строительства скважин и&nbsp;трубопроводов. И&nbsp;ни&nbsp;один промысел не&nbsp;работает без надежного энергоснабжения. Десятки объектов на&nbsp;месторождениях Ямала, Югры, в&nbsp;Тюменской, Томской, Омской, Оренбургской областях, Якутии обеспечивают теплом и&nbsp;электричеством специалисты &laquo;Газпромнефть Энергосистем&raquo;. На&nbsp;нем работают более трех тысяч человек.
        </p>
        <p>
          Многие сотрудники&nbsp;&mdash; недавние выпускники профильных учебных заведений, с&nbsp;которыми сотрудничает предприятие. Одно из&nbsp;них&nbsp;&mdash; Муравленковский многопрофильный колледж. Студенты проходят стажировку и&nbsp;практику на&nbsp;производственных объектах предприятия, а&nbsp;лучшие выпускники присоединяются к&nbsp;команде. Так они получают востребованную профессию и&nbsp;уверенность в&nbsp;будущем.
        </p>
      </Prose>
      <PercentSection />
      <Prose className="text-air">
        <p>
          Как выглядит такая работа на&nbsp;практике? Почему молодые специалисты стремятся в&nbsp;энергетику, чему учатся у&nbsp;старших коллег и&nbsp;какие возможности видят для дальнейшего развития? Чтобы получить ответы на&nbsp;вопросы, NEFT поговорила с&nbsp;четырьмя электромонтерами из&nbsp;Муравленко (ЯНАО), а&nbsp;также представителями предприятия и&nbsp;колледжа, который готовит кадры для отрасли.
        </p>
      </Prose>
      {people.map((person, index) => {
        const previous = people[index - 1];
        const flushWithPhoto = person.kind === "photo" && previous?.kind === "photo";
        const flushWithPlain = person.kind === "photo" && previous?.kind === "plain";
        const lightTitle = person.id === "podchuvalov";
        if (person.kind === "photo") {
          return (
            <div
              key={person.id}
              className={`relative ${flushWithPhoto ? "min-[1024px]:-mt-[clamp(80px,10.4vw,200px)]" : ""} ${flushWithPlain ? "-mt-[clamp(80px,10.4vw,200px)]" : ""}`}
            >
              <section className={`flex h-[50lvh] shrink-0 items-center justify-center ${lightTitle ? "bg-white" : "bg-[#0070ba]"} min-[1024px]:sticky min-[1024px]:top-0 min-[1024px]:z-0 min-[1024px]:h-auto min-[1024px]:min-h-screen`}>
                <GrowTitle className={`px-0 text-center ${lightTitle ? "text-[#0070ba]" : "text-white"} min-[769px]:px-6 min-[1200px]:px-0`}>
                  {person.title}
                </GrowTitle>
              </section>
              <div className="relative z-10 min-[1024px]:-mt-[100lvh]">
                <PhotoStorySection
                  coverWipe
                  cover={person.cover}
                  coverAlt={person.coverAlt}
                  coverClassName={person.coverClassName}
                  coverShift={person.coverShift}
                  coverNarrowRight={person.coverNarrowRight}
                  story={<PersonStory {...person} />}
                />
              </div>
            </div>
          );
        }
        return <NoPhotoSection key={person.id} {...person} />;
      })}
      <PartnershipSection />
      <Closing />
    </main>
  );
}
