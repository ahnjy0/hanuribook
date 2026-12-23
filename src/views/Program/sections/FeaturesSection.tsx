import type { ReactNode } from "react";
import OverviewModal from "./OverviewModal";

type Feature = { title: string; desc: ReactNode };

const FEATURES: Feature[] = [
  {
    title: "학년별 교과 연계",
    desc: (
      <>
        학년별 교과 주제를 이해하여
        {" "}
        <br className="hidden lg:inline" />
        학습 역량을 향상시킬 수 있습니다.
      </>
    ),
  },
  {
    title: "최신 평가 유형 반영",
    desc: (
      <>
        최신 서술형 및 수행평가 유형을 반영하여
        {" "}
        <br className="hidden lg:inline" />
        빠르게 대비할 수 있습니다.
      </>
    ),
  },
  {
    title: "매달 새로운 교재",
    desc: (
      <>
        매달 새롭게 개정되는 교재로
        {" "}
        <br className="hidden lg:inline" />
        다양한 독서를 할 수 있습니다.
      </>
    ),
  },
];

type Cover = { src: string; alt: string };
const C = "https://cdn.hanuribook.com/img/cover/";

/** 첫째 줄(맨 앞, 가장 크게, 가운데): 유아정규 · 초등정규 어휘리더 교재 표지 */
const FRONT: Cover[] = [
  { src: `${C}level1_01.jpg`, alt: "유아정규 꿈꾸는 새싹 교재 1" },
  { src: `${C}level1_02.jpg`, alt: "유아정규 꿈꾸는 새싹 교재 2" },
  { src: `${C}level2_01.jpg`, alt: "초등정규 어휘리더 교재 1" },
  { src: `${C}level2_02.jpg`, alt: "초등정규 어휘리더 교재 2" },
];

/** 둘째 줄(가운데 줄): 초등정규 독서리더 · 논리리더 → 중등 교재 표지 */
const MIDDLE: Cover[] = [
  { src: `${C}level3_01.jpg`, alt: "초등정규 독서리더 교재 1" },
  { src: `${C}level3_02.jpg`, alt: "초등정규 독서리더 교재 2" },
  { src: `${C}level4_01.jpg`, alt: "초등정규 논리리더 교재 1" },
  { src: `${C}level4_02.jpg`, alt: "초등정규 논리리더 교재 2" },
  { src: `${C}level5_01.jpg`, alt: "중등 소크라테스 교재 1" },
  { src: `${C}level5_02.jpg`, alt: "중등 소크라테스 교재 2" },
  { src: `${C}level5_03.jpg`, alt: "중등 소크라테스 교재 3" },
];

/** 셋째 줄(맨 뒷줄, 윗부분만 보임): 초등심화(초등3 · 4 · 5 · 6 각 1권) → 고등 문학 교재 표지 */
const BACK: Cover[] = [
  { src: `${C}science_01.jpg`, alt: "초등심화 과학탐탐 교재" },
  { src: `${C}history_01.jpg`, alt: "초등심화 똑똑 한국사 교재" },
  { src: `${C}geo_01.jpg`, alt: "초등심화 세계 문화 지리 교재" },
  { src: `${C}world_01.jpg`, alt: "초등심화 세계사 교재" },
  { src: `${C}level6_01.jpg`, alt: "소클 고등 문학 교재" },
];

/**
 * 교재 표지 3단 겹침(뒷줄 → 가운데 줄 → 앞줄): 앞줄이 뒷줄 아랫부분을 덮음. 표지 크기는 모두 같음(폭 16.39%)
 * 가로로도 조금씩 겹침: 간격 13.93% = 표지 폭의 85%(옆 표지가 15%쯤 덮음)
 * 폭 · 왼쪽 위치는 상자 폭 기준 %, 위 위치는 상자 높이 기준 %(화면 크기에 따라 같은 비율로 커지고 작아짐)
 *   뒷줄 5권: 가운데(13.94%부터), 위 0
 *   가운데 줄 7권: 왼쪽 0부터(끝까지 꽉 차게), 위 26.3%(뒷줄 표지의 아래 절반을 덮음)
 *   앞줄 4권: 가운데(20.91%부터 — 가운데 줄과 반 칸 어긋나게), 위 47.37%(가운데 줄 표지의 아래 60%를 덮음)
 *   상자 높이 = 폭 × 41.5%(앞줄 표지 아래 끝까지)
 * 모션: 뒷줄 → 가운데 줄 → 앞줄 순서로 한 권씩 아래에서 떠오름(card-rise, 0.08초 간격). 동작 줄이기 설정 시 없음
 */
const LAYERS: { covers: Cover[]; w: number; step: number; left0: number; top: number; z: number }[] = [
  { covers: BACK, w: 16.39, step: 13.93, left0: 13.94, top: 0, z: 0 },
  { covers: MIDDLE, w: 16.39, step: 13.93, left0: 0, top: 26.3, z: 10 },
  { covers: FRONT, w: 16.39, step: 13.93, left0: 20.91, top: 47.37, z: 20 },
];

function CoverStack() {
  let n = 0; // 모션 순번(뒷줄 첫 권부터)
  return (
    <ul className="relative m-0 mb-2 aspect-[1000/415] w-full max-w-[860px] list-none p-0 md:mb-4 lg:mb-6" aria-label="한우리 정규 과정 교재">
      {LAYERS.flatMap((l) =>
        l.covers.map((c, i) => {
          const order = n++;
          return (
            <li
              key={c.src}
              className="absolute animate-card-rise motion-reduce:animate-none"
              style={{
                left: `${l.left0 + i * l.step}%`,
                top: `${l.top}%`,
                width: `${l.w}%`,
                zIndex: l.z + i + 1,
                animationDelay: `${200 + order * 80}ms`,
              }}
            >
              <img
                className="block aspect-[3/4] h-auto w-full rounded-[3px] border border-solid border-[rgba(0,0,0,0.08)] object-cover shadow-[0_2px_5px_rgba(120,60,20,0.22)] lg:rounded-[5px]"
                src={c.src}
                width={400}
                height={533}
                alt={c.alt}
              />
            </li>
          );
        }),
      )}
    </ul>
  );
}

/**
 * 프로그램 소개 페이지 첫 섹션(히어로).
 * 연한 살구색 배경, 아래쪽 둥근 모서리, 흰 카드(그림자 없음).
 * 라벨·제목·설명 글자는 유아정규 '학습 효과' 섹션과 같은 스타일(흰 라운드 박스 라벨, 24/30px 제목, 14px 설명).
 */
export default function FeaturesSection() {
  return (
    <section
      className="relative overflow-hidden rounded-t-none rounded-b-[32px] bg-[#FFEDE0] px-0 pt-9 pb-10 lg:pt-16 lg:pb-20"
      aria-labelledby="feat"
    >
      <div className="relative mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center lg:gap-5">
        {/* 제목: 유아정규 '학습 효과'(Kinder/sections/EffectsSection) 제목과 같은 스타일(라벨 없음) */}
        <div className="mb-2 text-center">
          <h1 className="font-allimjang m-0 text-[28px] leading-[1.35] font-extrabold lg:text-[36px]" id="feat">
            읽기·독서·토론·논술로
            <br />
            문해력을 탄탄하게!
          </h1>
        </div>
        {/* 교재 표지 3단 겹침: 뒷줄 초등심화 · 중고등정규 / 가운데 줄 초등정규 / 앞줄 유아정규 */}
        <CoverStack />
        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3 lg:gap-5">
          {FEATURES.map((f, i) => (
            // 모션: 페이지가 열릴 때 카드가 차례로 떠오르기(0.15초 간격)
            <div
              key={f.title}
              className="flex animate-card-rise motion-reduce:animate-none"
              // 표지가 절반쯤 나왔을 때(1초) 카드가 이어서 떠오름
              style={{ animationDelay: `${1000 + i * 150}ms` }}
            >
            <article
              // 아이콘 없이 글만: 오른쪽 아이콘 자리 여백 · 아이콘용 최소 높이 없음
              className="flex w-full flex-col rounded-[24px] bg-white px-6 py-5 text-left md:rounded-[28px] md:p-7 lg:p-8"
            >
              <div>
                <strong className="text-[16px] text-[#C2410C]">{f.title}</strong>
                <p className="m-0 text-[15px] leading-[1.6] break-keep text-[#222222] md:text-[15px] md:leading-[1.7] lg:text-[16px]">
                  {f.desc}
                </p>
              </div>
            </article>
            </div>
          ))}
        </div>
        {/* 누르면 전체 커리큘럼 이미지를 모달로 보여 줌 */}
        <OverviewModal />
      </div>
    </section>
  );
}
