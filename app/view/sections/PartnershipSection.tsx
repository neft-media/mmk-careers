import panteleevFile from "@/public/images/peoples/panteleev.jpg";
import shishkinaFile from "@/public/images/peoples/shishkina.jpg";
import { placed } from "@/app/shared/coverCrop";

const panteleev = placed(panteleevFile, "/images/peoples/panteleev.jpg");
const shishkina = placed(shishkinaFile, "/images/peoples/shishkina.jpg");
import QuoteIcon from "@/public/icons/quote.svg";
import { PhotoStorySection } from "@/app/view/sections/PhotoStorySection";
import { GrowTitle } from "@/app/view/ui/GrowTitle";
import { StoryPiece } from "@/app/view/ui/Story";
import { Prose } from "@/app/view/sections/Prose";
import type { ReactNode } from "react";

const pad = "px-[clamp(20px,3.125vw,60px)]";
const body = "text-body leading-[1.33]";

function SpeakerStory({
  name,
  role,
  quote,
  quoteBy,
  children,
}: {
  name: string;
  role: ReactNode;
  quote: ReactNode;
  quoteBy?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[clamp(28px,3.125vw,60px)] py-[clamp(48px,5.2vw,100px)] text-white">
      <StoryPiece>
        <header className={`${pad} flex flex-col gap-[5px]`}>
          <h3 className="font-gpn-condensed text-name leading-none uppercase">
            {name}
          </h3>
          <p className="max-w-[520px] text-role leading-[1.2]">{role}</p>
        </header>
      </StoryPiece>
      <StoryPiece>
        <blockquote
          className={`${pad} flex flex-col gap-[20px] border-y border-white/40 py-[clamp(24px,2.08vw,40px)]`}
        >
          <QuoteIcon aria-hidden className="h-auto w-[48.3114px] shrink-0 fill-current text-white/40" />
          <div className={body}>
            <p>
              <em>{quote}</em>
              {quoteBy ? <span className="not-italic">{quoteBy}</span> : null}
            </p>
          </div>
        </blockquote>
      </StoryPiece>
      {children ? (
        <StoryPiece>
          <div className={`${pad} ${body}`}>{children}</div>
        </StoryPiece>
      ) : null}
    </div>
  );
}

export function PartnershipSection() {
  return (
    <div>
      <section className="air-match flex flex-col gap-[clamp(28px,3.125vw,60px)]">
        <GrowTitle>Кадры для отрасли</GrowTitle>
        <Prose>
          <p>
            Муравленковский многопрофильный колледж и&nbsp;&laquo;Газпромнефть Энергосистемы&raquo; сотрудничают более 25&nbsp;лет. Одна из&nbsp;основных целей партнерства&nbsp;&mdash; готовить востребованные кадры с&nbsp;учетом актуальных потребностей промышленности. Специалисты предприятия участвуют в&nbsp;разработке образовательных программ, преподают производственные дисциплины. Студенты колледжа проходят на&nbsp;предприятии стажировку и&nbsp;практику, а&nbsp;лучшие&nbsp;&mdash; трудоустраиваются еще во&nbsp;время учебы. К&nbsp;окончанию колледжа они уже имеют производственный опыт. Для работодателя это преимущество: начинающим сотрудникам требуется меньше времени, чтобы освоить рабочие процессы.
          </p>
        </Prose>
      </section>
      <PhotoStorySection
        cover={panteleev}
        coverAlt="Григорий Пантелеев в каске и спецодежде на фоне схемы электрооборудования"
        coverClassName="object-cover object-[center_20%]"
        coverShift={25}
        panelClassName="bg-[#e65907]"
        story={
          <SpeakerStory
            name="Григорий Пантелеев"
            role={
              <>
                руководитель направления по&nbsp;производственному обучению &laquo;Газпромнефть Энергосистем&raquo;
              </>
            }
            quote={
              <>
                &laquo;Никто не&nbsp;приходит на&nbsp;производство профессионалом: этот статус
                приобретается только в&nbsp;результате продолжительной работы, &laquo;набивания
                шишек&raquo;, самосовершенствования и&nbsp;готовности принимать новые вызовы. Для
                ускорения адаптации мы&nbsp;за&nbsp;каждым новичком закрепляем опытного наставника.
                В&nbsp;течение шести месяцев они работают вместе: молодой специалист осваивается
                в&nbsp;коллективе и&nbsp;получает практические навыки&raquo;
              </>
            }
            quoteBy={<>&nbsp;&mdash; отмечает Григорий.</>}
          >
            <p>
              Он&nbsp;сам прошел путь от&nbsp;рабочей до&nbsp;руководящей должности и&nbsp;знает, как важно постоянно учиться и&nbsp;осваивать новые инструменты. Сегодня меняется многое: оборудование, процессы и&nbsp;подходы к&nbsp;работе, внедряются цифровые системы, а&nbsp;для обучения используются VR-технологии, но&nbsp;незаменимым остается труд человека. И&nbsp;это дает молодым специалистам чувство уверенности в&nbsp;своем будущем.
            </p>
          </SpeakerStory>
        }
      />
      <PhotoStorySection
        cover={shishkina}
        coverAlt="Виктория Шишкина, заместитель директора Муравленковского многопрофильного колледжа"
        coverClassName="object-cover object-[center_15%]"
        coverShift={25}
        panelFrom="left"
        panelClassName="bg-[#0070ba]"
        story={
          <SpeakerStory
            name="Виктория Шишкина"
            role={
              <>
                заместитель директора по&nbsp;учебно-методической работе Муравленковского многопрофильного колледжа
              </>
            }
            quote={
              <>
                &laquo;Мы&nbsp;видим результаты, которые приносит наше сотрудничество с&nbsp;коллегами
                из&nbsp;нефтяной отрасли. Важно, что оно дает синергетический эффект. Пользу получают
                не&nbsp;только конкретное предприятие, колледж и&nbsp;наши выпускники, но&nbsp;также
                и&nbsp;вся промышленность. Повышается качество подготовки студентов в&nbsp;целом.
                Выпускники нашего колледжа востребованы на&nbsp;рынке труда, а&nbsp;это значит, что
                мы&nbsp;движемся в&nbsp;правильном направлении&raquo;
              </>
            }
            quoteBy={<>&nbsp;&mdash; говорит Виктория.</>}
          />
        }
      />
    </div>
  );
}
