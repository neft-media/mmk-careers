import Image from "next/image";
import top10 from "@/public/images/top-10.jpg";
import lavruhin from "@/public/images/lavruhin.jpg";
import multanov from "@/public/images/multanov.jpg";
import multanov2 from "@/public/images/multanov-2.jpg";
import podchuvalov from "@/public/images/podchuvalov.jpg";
import panteleev from "@/public/images/panteleev.jpg";
import shishkina from "@/public/images/shishkina.jpg";
import { Hero } from "@/app/view/sections/Hero";
import { PersonHeading } from "@/app/view/ui/PersonHeading";
import { SectionHeading } from "@/app/view/ui/SectionHeading";
import { Quote } from "@/app/view/ui/Quote";
import { RevealText } from "@/app/view/ui/RevealText";
import { cn } from "@/app/shared/css";

const wrapperClasses = cn(
  "max-w-350 mx-auto grid grid-cols-[250px_minmax(0,1fr)] px-6 text-xl max-[950px]:text-base",
  "max-[1200px]:grid-cols-[1fr]",
);
const contentWrapperClasses = cn(
  "w-full grid grid-cols-[minmax(0,1fr)_250px] gap-y-8",
  "max-[950px]:grid-cols-[1fr]",
);
const sectionClasses = cn(
  "flex flex-col gap-8 px-6",
  "max-[1200px]:pl-0",
  "max-[950px]:px-0",
);
const h2Classes =
  "sticky top-4 text-3xl uppercase font-gpn-condensed leading-none mb-8";
const imageWrapperRoundedClasses =
  "rounded-[20px] rounded-tl-[100px] rounded-br-[100px]";
const imageRoundedClasses =
  "rounded-[10px] rounded-tl-[90px] rounded-br-[90px]";
const imageWrapperClasses = cn(
  "relative w-full overflow-hidden p-[10px] border border-[#0070ba]/30",
  imageWrapperRoundedClasses,
);
const imageClasses = cn("block h-auto w-full", imageRoundedClasses);
const imageSizes =
  "(max-width: 950px) calc(100vw - 68px), (max-width: 1200px) calc(100vw - 342px), (max-width: 1400px) calc(100vw - 616px), 784px";
const footnoteClasses = cn(
  "absolute top-0 left-[calc(100%+2rem)] w-62.5 text-base leading-tight flex flex-col gap-2",
  "max-[950px]:static max-[950px]:w-full max-[950px]:mt-4 max-[950px]:text-center",
);
const imageFootnoteClasses = cn(footnoteClasses, "bottom-0 top-auto");
const infoFootnoteClasses = cn(footnoteClasses, "text-center max-[950px]:mb-8");
const quoteWrapperClasses = "col-span-2 pl-6 max-[1200px]:pl-0";

export default function Home() {
  return (
    <main className="flex flex-col gap-25">
      <Hero />
      <RevealText>
        <div className={cn(wrapperClasses)}>
          <div className={cn(contentWrapperClasses, "col-start-2")}>
            <div className={cn(sectionClasses)}>
              <p>
                Добыча нефти&nbsp;&mdash; задача со&nbsp;множеством слагаемых:
                от&nbsp;геологоразведки до&nbsp;строительства скважин
                и&nbsp;трубопроводов. И&nbsp;ни&nbsp;один промысел
                не&nbsp;работает без надежного энергоснабжения. Десятки объектов
                на&nbsp;месторождениях Ямала, Югры, в&nbsp;Тюменской, Томской,
                Омской, Оренбургской областях, Якутии обеспечивают теплом
                и&nbsp;электричеством специалисты &laquo;Газпромнефть
                Энергосистем&raquo;. На&nbsp;нем работают более трех тысяч
                человек.
              </p>
              <p>
                Многие сотрудники&nbsp;&mdash; недавние выпускники профильных
                учебных заведений, с&nbsp;которыми сотрудничает предприятие.
                Одно из&nbsp;них&nbsp;&mdash; Муравленковский многопрофильный
                колледж. Студенты проходят стажировку и&nbsp;практику
                на&nbsp;производственных объектах предприятия, а&nbsp;лучшие
                выпускники присоединяются к&nbsp;команде. Так они получают
                востребованную профессию и&nbsp;уверенность в&nbsp;будущем.
              </p>
              <div data-reveal className={cn(imageWrapperClasses)}>
                <Image
                  src={top10}
                  alt="Электромонтажники вошли в топ-10 самых востребованных специалистов в 2026 году"
                  sizes={imageSizes}
                  placeholder="blur"
                  className={cn(imageClasses)}
                />
              </div>
              <div className="relative">
                <aside className={infoFootnoteClasses}>
                  <p>
                    <span className="uppercase block font-gpn-condensed text-6xl leading-none text-[#0070ba]">
                      топ-10
                    </span>
                    <span className="mt-2 block">
                      самых востребованных специалистов в&nbsp;2026 году
                    </span>
                  </p>
                </aside>
                <p>
                  Высокий спрос на&nbsp;специалистов энергетической отрасли
                  подтверждает статистика. За&nbsp;прошлый год потребность
                  в&nbsp;электромонтажниках, техниках-электриках
                  и&nbsp;электромонтерах в&nbsp;России выросла на&nbsp;57%.
                  А&nbsp;в&nbsp;2026 году электромонтажники вошли в&nbsp;топ-10
                  самых востребованных специалистов,{" "}
                  <a
                    href="https://www.rbc.ru/society/14/08/2026/6a7e3d5a9a7947506a866b49"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0070ba] underline decoration-1 underline-offset-4"
                  >
                    сообщало
                  </a>{" "}
                  РБК со&nbsp;ссылкой на&nbsp;данные кадрового портала hh.ru.
                </p>
              </div>
              <p>
                Как выглядит такая работа на&nbsp;практике? Почему молодые
                специалисты стремятся в&nbsp;энергетику, чему учатся
                у&nbsp;старших коллег и&nbsp;какие возможности видят для
                дальнейшего развития? Чтобы получить ответы на&nbsp;вопросы,
                NEFT поговорила с&nbsp;четырьмя электромонтерами
                из&nbsp;Муравленко (ЯНАО), а&nbsp;также представителями
                предприятия и&nbsp;колледжа, который готовит кадры для отрасли.
              </p>
            </div>
          </div>
        </div>

        {/* Скучных дней не бывает */}
        <div className={cn(wrapperClasses)}>
          <div>
            <SectionHeading className={cn(h2Classes)}>
              Скучных дней не&nbsp;бывает
            </SectionHeading>
          </div>
          <div className={cn(contentWrapperClasses)}>
            <div className={cn(sectionClasses)}>
              <div data-reveal className={cn(imageWrapperClasses)}>
                <Image
                  src={lavruhin}
                  alt="Захар Лаврухин в каске работает у распределительного щита с измерительными приборами"
                  sizes={imageSizes}
                  placeholder="blur"
                  className={cn(imageClasses)}
                />
              </div>
              <PersonHeading
                name="Захар Лаврухин"
                role={
                  <>
                    электромонтер диспетчерского оборудования
                    и&nbsp;телеавтоматики
                  </>
                }
              />
              <p>
                Захар еще в&nbsp;школе интересовался техникой, роботами, поэтому
                и&nbsp;профессию выбрал соответствующую. Сейчас он&nbsp;работает
                с&nbsp;диспетчерским оборудованием и&nbsp;телеавтоматикой. Эти
                системы позволяют дистанционно контролировать энергетические
                объекты, собирать данные об&nbsp;их&nbsp;работе и&nbsp;вовремя
                замечать неполадки. На&nbsp;производстве Захар продолжает
                осваивать технические процессы и&nbsp;знает, что может
                рассчитывать на&nbsp;поддержку старших коллег.
              </p>
              <Quote>
                &laquo;Скучных дней у&nbsp;нас не&nbsp;бывает: каждую смену
                происходит что-то новое и&nbsp;интересное&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; отмечает Захар.
                </span>
              </Quote>
              <p>
                Основа труда электромонтера&nbsp;&mdash; неукоснительное
                соблюдение правил безопасности. А&nbsp;еще приходится работать
                и&nbsp;в&nbsp;снег, и&nbsp;в&nbsp;дождь, и&nbsp;в&nbsp;жару.
                В&nbsp;обоих вопросах помогают СИЗы&nbsp;&mdash; средства
                индивидуальной защиты.{" "}
                <em>
                  &laquo;Нас обеспечивают удобной спецодеждой, специально
                  созданной для работы с&nbsp;электричеством. Она гарантирует
                  комфорт в&nbsp;любую погоду и&nbsp;имеет защитные
                  свойства&raquo;
                </em>
                ,&nbsp;&mdash; говорит молодой энергетик.
              </p>
              <p>
                Тем, кто только выбирает профессию, Захар советует
                не&nbsp;бояться пробовать новое. Сам, в&nbsp;свободное время,
                он&nbsp;осваивает нотную грамоту и&nbsp;учится играть
                на&nbsp;электрической бас-гитаре. Чем не&nbsp;увлечение для
                электромонтера?
              </p>
            </div>
          </div>
        </div>

        {/* Работа учит ответственности */}
        <div className={cn(wrapperClasses)}>
          <div>
            <SectionHeading className={cn(h2Classes)}>
              Работа учит ответственности
            </SectionHeading>
          </div>
          <div className={cn(contentWrapperClasses)}>
            <div className={cn(sectionClasses)}>
              <div data-reveal className={cn(imageWrapperClasses)}>
                <Image
                  src={multanov}
                  alt="Алексей Мултанов в спецодежде и каске с инструментом на производственной площадке"
                  sizes={imageSizes}
                  placeholder="blur"
                  className={cn(imageClasses)}
                />
              </div>
              <PersonHeading
                name="Алексей Мултанов"
                role={
                  <>
                    электромонтер по&nbsp;ремонту и&nbsp;обслуживанию
                    электрооборудования
                  </>
                }
              />
              <p>
                Алексей родился и&nbsp;вырос на&nbsp;Ямале в&nbsp;семье коренных
                жителей Севера, где традиционными занятиями были и&nbsp;остаются
                охота, рыбалка, оленеводство, но&nbsp;получил промышленную
                специальность. После школы молодой человек окончил
                Муравленковский многопрофильный колледж. И&nbsp;затем пошел
                работать по&nbsp;профессии.
              </p>
              <p>
                Освоиться на&nbsp;производстве помогли коллеги. Они делились
                опытом, поддерживали и&nbsp;объясняли тонкости профессии.
                А&nbsp;преодолеть боязнь высоты Алексею помогли организованные
                на&nbsp;предприятии тренинги.
              </p>
              <p>
                Теперь выезды на&nbsp;месторождения, осмотры, ремонт
                и&nbsp;монтаж электрооборудования стали привычны. Но&nbsp;бывают
                и&nbsp;необычные моменты. Среди запомнившихся&nbsp;&mdash;
                командировка за&nbsp;Полярный круг, где удивила
                природа&nbsp;&mdash; бескрайняя тундра и&nbsp;полное отсутствие
                деревьев. Профессия энергетика научила Алексея большей
                ответственности, особому вниманию к&nbsp;безопасности,
                а&nbsp;еще дала новые возможности.
              </p>
              <Quote>
                &laquo;Работа позволяет мне развиваться, участвовать
                в&nbsp;профессиональных конкурсах, расти по&nbsp;карьерной
                лестнице. И&nbsp;в&nbsp;то&nbsp;же время оставляет достаточно
                времени на&nbsp;себя. Я&nbsp;провожу время с&nbsp;друзьями,
                играю в&nbsp;футбол и&nbsp;помогаю семье
                по&nbsp;хозяйству&nbsp;&mdash; в&nbsp;отпуске ставил загон для
                оленей. Мне важно сохранять равновесие между работой
                и&nbsp;личной жизнью&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; говорит Алексей.
                </span>
              </Quote>
            </div>
          </div>
        </div>

        {/* Главный навык - внимательность */}
        <div className={cn(wrapperClasses)}>
          <div>
            <SectionHeading className={cn(h2Classes)}>
              Главный навык&nbsp;&mdash; внимательность
            </SectionHeading>
          </div>
          <div className={cn(contentWrapperClasses)}>
            <div className={cn(sectionClasses)}>
              <PersonHeading
                name="Дмитрий Шадрин"
                role={<>электромонтер по&nbsp;испытаниям и&nbsp;измерениям</>}
              />
              <p>
                Выбрать профессию в&nbsp;энергетике Дмитрию посоветовали
                родители, которые трудятся в&nbsp;этой сфере. И&nbsp;поэтому,
                после окончания школы, молодой человек пошел получать рабочую
                специальность.
              </p>
              <p>
                Учеба давалась легко&nbsp;&mdash; помогла любовь к&nbsp;физике
                еще со&nbsp;школьных времен. Но&nbsp;одно дело теория,
                другое&nbsp;&mdash; практика. Она оказалась сложнее.
                На&nbsp;первых порах, признается Дмитрий, ему недоставало
                собранности. Но&nbsp;опытные наставники помогли справиться
                с&nbsp;затруднениями.
              </p>
              <Quote>
                &laquo;Я&nbsp;благодарен коллегам, которые меня поддержали, дали
                ценные советы и&nbsp;подсказали, на&nbsp;что обращать внимание
                в&nbsp;первую очередь&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; говорит Дмитрий.
                </span>
              </Quote>
              <p>
                Сейчас в&nbsp;его обязанности входят выезды
                на&nbsp;месторождения и&nbsp;поиск дефектов
                в&nbsp;электроустановках. Ему интересно работать
                с&nbsp;измерительными приборами и&nbsp;разбираться
                в&nbsp;состоянии оборудования.
              </p>
              <Quote>
                &laquo;Главный навык в&nbsp;нашей профессии&nbsp;&mdash;
                внимательность&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; отмечает молодой специалист.
                </span>
              </Quote>
              <div data-reveal className={cn(imageWrapperClasses)}>
                <Image
                  src={multanov2}
                  alt="Алексей Мултанов с коллегой у учебного стенда «Электромонтаж и наладка»"
                  sizes={imageSizes}
                  placeholder="blur"
                  className={cn(imageClasses)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Можно строить планы на будущее */}
        <div className={cn(wrapperClasses)}>
          <div>
            <SectionHeading className={cn(h2Classes)}>
              Можно строить планы на&nbsp;будущее
            </SectionHeading>
          </div>
          <div className={cn(contentWrapperClasses)}>
            <div className={cn(sectionClasses)}>
              <PersonHeading
                name="Родион Вылла"
                role={
                  <>
                    электромонтер по&nbsp;ремонту и&nbsp;обслуживанию
                    электрооборудования
                  </>
                }
              />
              <p>
                Освоить тонкости профессии Родиону помогал двоюродный брат,
                который тоже работает электромонтером. Он&nbsp;рассказывал, как
                устроено оборудование, объяснял, как вести себя при работе
                с&nbsp;электроустановками и&nbsp;соблюдать меры безопасности.
              </p>
              <Quote>
                &laquo;После колледжа, когда выходишь на&nbsp;работу, уже все
                видишь своими глазами и&nbsp;намного быстрее начинаешь понимать
                процессы&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; рассказывает Родион.
                </span>
              </Quote>
              <p>
                Задача ремонтников&nbsp;&mdash; проверить опоры линий
                электропередачи и&nbsp;устранить повреждения после непогоды.
                А&nbsp;в&nbsp;обычные дни бригада может заниматься текущим
                ремонтом или монтажом оборудования. Родиону интересно работать
                на&nbsp;высоте. Еще в&nbsp;детстве он&nbsp;с&nbsp;легкостью
                лазал по&nbsp;деревьям, и&nbsp;страха никогда не&nbsp;было.
                Однако на&nbsp;производстве важно не&nbsp;только чувствовать
                себя уверенно, но&nbsp;и&nbsp;строго соблюдать технику
                безопасности. Этому уделяют много внимания: каждый должен
                использовать средства защиты, соблюдать порядок действий
                на&nbsp;объекте и&nbsp;уметь оказать первую помощь.
              </p>
              <p>
                Работа помогла молодому специалисту стать более собранным
                и&nbsp;ответственным. Родион строит планы на&nbsp;будущее
                и&nbsp;уже готовится сдавать экзамены для повышения
                квалификации. В&nbsp;компании созданы все условия для развития
                молодежи: организовано внутреннее обучение, тренинги,
                а&nbsp;также проводятся конкурсы профмастерства. Перспективы
                широкие. Как отмечает Родион, есть примеры, когда начинающие
                специалисты дорастали до&nbsp;должности мастера уже
                в&nbsp;23&nbsp;года.
              </p>
            </div>
          </div>
        </div>

        {/* Север не терпит суеты */}
        <div className={cn(wrapperClasses)}>
          <div>
            <SectionHeading className={cn(h2Classes)}>
              Север не&nbsp;терпит суеты
            </SectionHeading>
          </div>
          <div className={cn(contentWrapperClasses)}>
            <div className={cn(sectionClasses)}>
              <div data-reveal className={cn(imageWrapperClasses)}>
                <Image
                  src={podchuvalov}
                  alt="Дмитрий Подчувалов в каске проверяет оборудование цифровым мультиметром"
                  sizes={imageSizes}
                  placeholder="blur"
                  className={cn(imageClasses)}
                />
              </div>
              <PersonHeading
                name="Дмитрий Подчувалов"
                role={
                  <>
                    электромонтер по&nbsp;ремонту и&nbsp;обслуживанию
                    электрооборудования
                  </>
                }
              />
              <p>
                Дмитрий родился и&nbsp;вырос в&nbsp;Муравленко. Энергетику
                он&nbsp;выбрал осознанно: свет и&nbsp;тепло людям нужны всегда.
                В&nbsp;колледже учиться было интересно, но&nbsp;теория давалась
                непросто. Зато на&nbsp;практике все пошло легче, хоть Крайний
                Север&nbsp;&mdash; место суровое. Он&nbsp;не&nbsp;терпит суеты,
                не&nbsp;прощает расслабленности, требует точности
                и&nbsp;собранности. Температура под минус 40&nbsp;здесь
                не&nbsp;редкость.
              </p>
              <p>
                Дмитрий вспоминает свой первый аварийный выезд. Из-за мороза
                понизился уровень масла в&nbsp;трансформаторе силовой
                подстанции. Нужно было срочно исправлять ситуацию, чтобы
                не&nbsp;допустить остановки производства. Справиться
                с&nbsp;нервами помог наставник, который спокойно скоординировал
                действия молодого специалиста. Такая практика помогает новичку
                не&nbsp;растеряться и&nbsp;быстрее освоить профессию. Сейчас
                Дмитрий отмечает, что работа в&nbsp;энергетике во&nbsp;многом
                изменила его характер.
              </p>
              <Quote>
                &laquo;Профессия сделала меня более ответственным, собранным
                и&nbsp;пунктуальным даже в&nbsp;повседневной жизни.
                Я&nbsp;перестал откладывать решения на&nbsp;потом&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; говорит молодой человек.
                </span>
              </Quote>
            </div>
          </div>
        </div>

        {/* Кадры для отрасли */}
        <div className={cn(wrapperClasses)}>
          <div>
            <SectionHeading className={cn(h2Classes)}>
              Кадры для отрасли
            </SectionHeading>
          </div>
          <div className={cn(contentWrapperClasses)}>
            <div className={cn(sectionClasses)}>
              <p>
                Муравленковский многопрофильный колледж
                и&nbsp;&laquo;Газпромнефть Энергосистемы&raquo; сотрудничают
                более 25&nbsp;лет. Одна из&nbsp;основных целей
                партнерства&nbsp;&mdash; готовить востребованные кадры
                с&nbsp;учетом актуальных потребностей промышленности.
                Специалисты предприятия участвуют в&nbsp;разработке
                образовательных программ, преподают производственные дисциплины.
                Студенты колледжа проходят на&nbsp;предприятии стажировку
                и&nbsp;практику, а&nbsp;лучшие&nbsp;&mdash; трудоустраиваются
                еще во&nbsp;время учебы. К&nbsp;окончанию колледжа они уже имеют
                производственный опыт. Для работодателя это преимущество:
                начинающим сотрудникам требуется меньше времени, чтобы освоить
                рабочие процессы.
              </p>
            </div>
            <div className={cn(quoteWrapperClasses)}>
              <Quote
                image={panteleev}
                imageAlt="Григорий Пантелеев, руководитель направления по производственному обучению «Газпромнефть Энергосистем»"
                name="Григорий Пантелеев"
                caption={
                  <>
                    руководитель направления по&nbsp;производственному обучению
                    &laquo;Газпромнефть Энергосистем&raquo;
                  </>
                }
              >
                &laquo;Никто не&nbsp;приходит на&nbsp;производство
                профессионалом: этот статус приобретается только
                в&nbsp;результате продолжительной работы, &bdquo;набивания
                шишек&ldquo;, самосовершенствования и&nbsp;готовности принимать
                новые вызовы. Для ускорения адаптации мы&nbsp;за&nbsp;каждым
                новичком закрепляем опытного наставника. В&nbsp;течение шести
                месяцев они работают вместе: молодой специалист осваивается
                в&nbsp;коллективе и&nbsp;получает практические навыки&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; отмечает Григорий Пантелеев.
                </span>
              </Quote>
            </div>
            <div className={cn(sectionClasses)}>
              <p>
                Он&nbsp;сам прошел путь от&nbsp;рабочей до&nbsp;руководящей
                должности и&nbsp;знает, как важно постоянно учиться
                и&nbsp;осваивать новые инструменты. Сегодня меняется многое:
                оборудование, процессы и&nbsp;подходы к&nbsp;работе, внедряются
                цифровые системы, а&nbsp;для обучения используются
                VR-технологии, но&nbsp;незаменимым остается труд человека.
                И&nbsp;это дает молодым специалистам чувство уверенности
                в&nbsp;своем будущем.
              </p>
            </div>
            <div className={cn(quoteWrapperClasses)}>
              <Quote
                image={shishkina}
                imageAlt="Виктория Шишкина, заместитель директора по учебно-методической работе Муравленковского многопрофильного колледжа"
                name="Виктория Шишкина"
                caption={
                  <>
                    заместитель директора по&nbsp;учебно-методической работе
                    Муравленковского многопрофильного колледжа
                  </>
                }
              >
                &laquo;Мы&nbsp;видим результаты, которые приносит наше
                сотрудничество с&nbsp;коллегами из&nbsp;нефтяной отрасли. Важно,
                что оно дает синергетический эффект. Пользу получают
                не&nbsp;только конкретное предприятие, колледж и&nbsp;наши
                выпускники, но&nbsp;также и&nbsp;вся промышленность. Повышается
                качество подготовки студентов в&nbsp;целом. Выпускники нашего
                колледжа востребованы на&nbsp;рынке труда, а&nbsp;это значит,
                что мы&nbsp;движемся в&nbsp;правильном направлении&raquo;
                <span className="not-italic">
                  ,&nbsp;&mdash; говорит Виктория Шишкина.
                </span>
              </Quote>
            </div>
          </div>
        </div>

        {/* Верный выбор */}
        <div className={cn(wrapperClasses)}>
          <div>
            <SectionHeading className={cn(h2Classes)}>
              Верный выбор
            </SectionHeading>
          </div>
          <div className={cn(contentWrapperClasses)}>
            <div className={cn(sectionClasses)}>
              <p>
                У&nbsp;каждого из&nbsp;четырех героев был свой путь
                в&nbsp;профессию. Но&nbsp;все четверо говорят о&nbsp;важности
                выбора и&nbsp;отмечают, что не&nbsp;ошиблись. Сегодня
                современный рабочий&nbsp;&mdash; это человек, имеющий
                качественное образование, разбирающийся в&nbsp;новых технологиях
                и&nbsp;сложных процессах, готовый развиваться в&nbsp;своем деле.
                Колледж дает основу, производство помогает применить знания,
                а&nbsp;наставничество и&nbsp;поддержка компании дают возможность
                уверенно выстраивать собственный карьерный трек.
              </p>
            </div>
          </div>
        </div>
      </RevealText>
    </main>
  );
}
