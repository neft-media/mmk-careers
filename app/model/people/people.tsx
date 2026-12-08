import lavruhinCoverFile from "@/public/images/peoples/lavruhin/main.jpg";
import lavruhinPortraitFile from "@/public/images/peoples/lavruhin/1.jpg";
import multanovCoverFile from "@/public/images/peoples/multanov/main.jpg";
import multanovPortraitFile from "@/public/images/peoples/multanov/1.jpg";
import podchuvalovCoverFile from "@/public/images/peoples/podchuvalov/main.jpg";
import { placed, type PlacedImage } from "@/app/shared/coverCrop";
import type { StaticImageData } from "next/image";
import { Fragment, type ReactNode } from "react";

const lavruhinCover = placed(lavruhinCoverFile, "/images/peoples/lavruhin/main.jpg");
const multanovCover = placed(multanovCoverFile, "/images/peoples/multanov/main.jpg");
const podchuvalovCover = placed(podchuvalovCoverFile, "/images/peoples/podchuvalov/main.jpg");

export type PhotoPerson = {
  id: string;
  title: string;
  cover: PlacedImage;
  coverAlt: string;
  name: string;
  role: ReactNode;
  lead: ReactNode;
  quote: ReactNode;
  quoteBy: ReactNode;
  middle: ReactNode;
  portrait?: StaticImageData;
  portraitAlt?: string;
  portraitClassName?: string;
  closing?: ReactNode;
  quoteLast?: boolean;
  pullUp?: boolean;
  coverClassName?: string;
  coverShift?: number;
  coverNarrowRight?: number;
};

export type PlainPerson = {
  id: string;
  title: string;
  name: string;
  role: ReactNode;
  asideQuote: ReactNode;
  paragraphs: ReactNode[];
  footerQuote?: ReactNode;
  footerBy?: ReactNode;
  pullUp?: boolean;
  /** Заголовок обычным блоком, без горизонтальной прокрутки. */
  blockTitle?: boolean;
};

export const photoPeople: PhotoPerson[] = [
  {
    id: "lavruhin",
    title: "Скучных дней не бывает",
    cover: lavruhinCover,
    coverAlt: "Захар Лаврухин в каске работает в распределительном шкафу",
    name: "Захар Лаврухин", role: <>электромонтер диспетчерского оборудования и&nbsp;телеавтоматики</>, lead: ( <> Захар еще в&nbsp;школе интересовался техникой, роботами, поэтому и&nbsp;профессию выбрал соответствующую. Сейчас он&nbsp;работает с&nbsp;диспетчерским оборудованием и&nbsp;телеавтоматикой. Эти системы позволяют дистанционно контролировать энергетические объекты, собирать данные об&nbsp;их&nbsp;работе и&nbsp;вовремя замечать неполадки. На&nbsp;производстве Захар продолжает осваивать технические процессы и&nbsp;знает, что может рассчитывать на&nbsp;поддержку старших коллег.
      </>
    ), quote: ( <> &laquo;Скучных дней у&nbsp;нас не&nbsp;бывает: каждую смену происходит что-то новое и&nbsp;интересное&raquo;,
      </>
    ), quoteBy: <>&nbsp;&mdash; отмечает Захар.</>,
    middle: (
      <>
        Основа труда электромонтера&nbsp;&mdash; неукоснительное соблюдение правил безопасности.
        А&nbsp;еще приходится работать и&nbsp;в&nbsp;снег, и&nbsp;в&nbsp;дождь, и&nbsp;в&nbsp;жару.
        В&nbsp;обоих вопросах помогают СИЗы&nbsp;&mdash; средства индивидуальной защиты.{" "}
        <em>
          &laquo;Нас обеспечивают удобной спецодеждой, специально созданной для работы с&nbsp;электричеством. Она гарантирует комфорт в&nbsp;любую погоду и&nbsp;имеет защитные свойства&raquo;,
        </em>{" "}
        &nbsp;&mdash; говорит молодой энергетик.
      </>
    ),
    portrait: lavruhinPortraitFile,
    portraitAlt: "Захар Лаврухин у щита управления", closing: ( <> Тем, кто только выбирает профессию, Захар советует не&nbsp;бояться пробовать новое. Сам, в&nbsp;свободное время, он&nbsp;осваивает нотную грамоту и&nbsp;учится играть на&nbsp;электрической бас-гитаре. Чем не&nbsp;увлечение для электромонтера?
      </>
    ),
    coverNarrowRight: 0.15,
    pullUp: true,
  },
  {
    id: "multanov",
    title: "Работа учит ответственности",
    cover: multanovCover,
    coverAlt: "Алексей Мултанов в каске у промышленного оборудования",
    name: "Алексей Мултанов", role: <>электромонтер по&nbsp;ремонту и&nbsp;обслуживанию электрооборудования</>, lead: ( <> Алексей родился и&nbsp;вырос на&nbsp;Ямале в&nbsp;семье коренных жителей Севера, где традиционными занятиями были и&nbsp;остаются охота, рыбалка, оленеводство, но&nbsp;получил промышленную специальность. После школы молодой человек окончил Муравленковский многопрофильный колледж. И&nbsp;затем пошел работать по&nbsp;профессии.
      </>
    ), quote: ( <> &laquo;Работа позволяет мне развиваться, участвовать в&nbsp;профессиональных конкурсах, расти по&nbsp;карьерной лестнице. И&nbsp;в&nbsp;то&nbsp;же время оставляет достаточно времени на&nbsp;себя. Я&nbsp;провожу время с&nbsp;друзьями, играю в&nbsp;футбол и&nbsp;помогаю семье по&nbsp;хозяйству&nbsp;&mdash; в&nbsp;отпуске ставил загон для оленей. Мне важно сохранять равновесие между работой и&nbsp;личной жизнью&raquo;,
      </>
    ), quoteBy: <>&nbsp;&mdash; говорит Алексей.</>, middle: ( <> Освоиться на&nbsp;производстве помогли коллеги. Они делились опытом, поддерживали и&nbsp;объясняли тонкости профессии. А&nbsp;преодолеть боязнь высоты Алексею помогли организованные на&nbsp;предприятии тренинги.
      </>
    ),
    portrait: multanovPortraitFile,
    portraitAlt: "Алексей Мултанов с инструментом у электродвигателя",
    portraitClassName: "object-cover object-top", closing: ( <> Теперь выезды на&nbsp;месторождения, осмотры, ремонт и&nbsp;монтаж электрооборудования стали привычны. Но&nbsp;бывают и&nbsp;необычные моменты. Среди запомнившихся&nbsp;&mdash; командировка за&nbsp;Полярный круг, где удивила природа&nbsp;&mdash; бескрайняя тундра и&nbsp;полное отсутствие деревьев. Профессия энергетика научила Алексея большей ответственности, особому вниманию к&nbsp;безопасности, а&nbsp;еще дала новые возможности.
      </>
    ),
    quoteLast: true,
    coverNarrowRight: 0.3,
    pullUp: true,
  },
];

export const plainPeople: PlainPerson[] = [
  {
    id: "shadrin",
    title: "Главный навык — внимательность",
    name: "Дмитрий Шадрин", role: <>электромонтер по&nbsp;испытаниям и&nbsp;измерениям</>, asideQuote: ( <> &laquo;Я&nbsp;благодарен коллегам, которые меня поддержали, дали ценные советы и&nbsp;подсказали, на&nbsp;что обращать внимание в&nbsp;первую очередь&raquo;
      </>
    ), paragraphs: [ <Fragment key="parents"> Выбрать профессию в&nbsp;энергетике Дмитрию посоветовали родители, которые трудятся в&nbsp;этой сфере. И&nbsp;поэтому, после окончания школы, молодой человек пошел получать рабочую специальность.
      </Fragment>, <Fragment key="study"> Учеба давалась легко&nbsp;&mdash; помогла любовь к&nbsp;физике еще со&nbsp;школьных времен. Но&nbsp;одно дело теория, другое&nbsp;&mdash; практика. Она оказалась сложнее. На&nbsp;первых порах, признается Дмитрий, ему недоставало собранности. Но&nbsp;опытные наставники помогли справиться с&nbsp;затруднениями.
      </Fragment>, <Fragment key="defects"> Сейчас в&nbsp;его обязанности входят выезды на&nbsp;месторождения и&nbsp;поиск дефектов в&nbsp;электроустановках. Ему интересно работать с&nbsp;измерительными приборами и&nbsp;разбираться в&nbsp;состоянии оборудования.
      </Fragment>, ], footerQuote: ( <>&laquo;Главный навык в&nbsp;нашей профессии&nbsp;&mdash; внимательность&raquo;,</>
    ), footerBy: <>&nbsp;&mdash; отмечает молодой специалист</>,
    pullUp: true,
  },
  {
    id: "vylla",
    title: "Можно строить планы на будущее",
    name: "Родион Вылла", role: <>электромонтер по&nbsp;ремонту и&nbsp;обслуживанию электрооборудования</>, asideQuote: ( <> &laquo;После колледжа, когда выходишь на&nbsp;работу, уже все видишь своими глазами и&nbsp;намного быстрее начинаешь понимать процессы&raquo;
      </>
    ), paragraphs: [ <Fragment key="brother"> Освоить тонкости профессии Родиону помогал двоюродный брат, который тоже работает электромонтером. Он&nbsp;рассказывал, как устроено оборудование, объяснял, как вести себя при работе с&nbsp;электроустановками и&nbsp;соблюдать меры безопасности.
      </Fragment>, <Fragment key="lines"> Задача ремонтников&nbsp;&mdash; проверить опоры линий электропередачи и&nbsp;устранить повреждения после непогоды. А&nbsp;в&nbsp;обычные дни бригада может заниматься текущим ремонтом или монтажом оборудования. Родиону интересно работать на&nbsp;высоте. Еще в&nbsp;детстве он&nbsp;с&nbsp;легкостью лазал по&nbsp;деревьям, и&nbsp;страха никогда не&nbsp;было. Однако на&nbsp;производстве важно не&nbsp;только чувствовать себя уверенно, но&nbsp;и&nbsp;строго соблюдать технику безопасности. Этому уделяют много внимания: каждый должен использовать средства защиты, соблюдать порядок действий на&nbsp;объекте и&nbsp;уметь оказать первую помощь.
      </Fragment>, <Fragment key="plans"> Работа помогла молодому специалисту стать более собранным и&nbsp;ответственным. Родион строит планы на&nbsp;будущее и&nbsp;уже готовится сдавать экзамены для повышения квалификации. В&nbsp;компании созданы все условия для развития молодежи: организовано внутреннее обучение, тренинги, а&nbsp;также проводятся конкурсы профмастерства. Перспективы широкие. Как отмечает Родион, есть примеры, когда начинающие специалисты дорастали до&nbsp;должности мастера уже в&nbsp;23&nbsp;года.
      </Fragment>,
    ],
    blockTitle: true,
    pullUp: true,
  },
];

const podchuvalov: PhotoPerson = {
  id: "podchuvalov",
  title: "Север не терпит суеты",
  cover: podchuvalovCover,
  coverAlt: "Дмитрий Подчувалов в каске проверяет оборудование измерительным прибором",
  name: "Дмитрий Подчувалов", role: <>электромонтер по&nbsp;ремонту и&nbsp;обслуживанию электрооборудования</>, lead: ( <> Дмитрий родился и&nbsp;вырос в&nbsp;Муравленко. Энергетику он&nbsp;выбрал осознанно: свет и&nbsp;тепло людям нужны всегда. В&nbsp;колледже учиться было интересно, но&nbsp;теория давалась непросто. Зато на&nbsp;практике все пошло легче, хоть Крайний Север&nbsp;&mdash; место суровое. Он&nbsp;не&nbsp;терпит суеты, не&nbsp;прощает расслабленности, требует точности и&nbsp;собранности. Температура под минус 40&nbsp;здесь не&nbsp;редкость.
    </>
  ), middle: ( <> Дмитрий вспоминает свой первый аварийный выезд. Из-за мороза понизился уровень масла в&nbsp;трансформаторе силовой подстанции. Нужно было срочно исправлять ситуацию, чтобы не&nbsp;допустить остановки производства. Справиться с&nbsp;нервами помог наставник, который спокойно скоординировал действия молодого специалиста. Такая практика помогает новичку не&nbsp;растеряться и&nbsp;быстрее освоить профессию. Сейчас Дмитрий отмечает, что работа в&nbsp;энергетике во&nbsp;многом изменила его характер.
    </>
  ), quote: ( <> &laquo;Профессия сделала меня более ответственным, собранным и&nbsp;пунктуальным даже в&nbsp;повседневной жизни. Я&nbsp;перестал откладывать решения на&nbsp;потом&raquo;,
    </>
  ), quoteBy: <>&nbsp;&mdash; говорит молодой человек.</>,
  quoteLast: true,
  coverClassName: "object-cover object-right",
  coverShift: 45,
  coverNarrowRight: 0.15,
  pullUp: true,
};

export type Person =
  | ({ kind: "photo" } & PhotoPerson)
  | ({ kind: "plain" } & PlainPerson);

export const people: Person[] = [
  ...photoPeople.map((person) => ({ kind: "photo" as const, ...person })),
  ...plainPeople.map((person) => ({ kind: "plain" as const, ...person })),
  { kind: "photo" as const, ...podchuvalov },
];
