import type { ReactNode } from "react";
type Book = {
  title: string;
  age: string;
  desc: ReactNode;
  src: string;
  w: number;
  h: number;
  /** 카드별 강조색: 권장 연령 글자 / 표지 진열 영역 배경 */
  accent: string;
  stage: string;
};

const BOOKS: Book[] = [
  {
    title: "꿈꾸는 새싹 1",
    age: "6세",
    accent: "#E8508A",
    stage: "#FDF0F5",
    desc: (
      <>
        생각하는 힘의 기초는 상상력,
        <br />
        풍부한 상상력 기르기
      </>
    ),
    src: "https://cdn.hanuribook.com/img/cover/level1_01.jpg",
    w: 400,
    h: 533,
  },
  {
    title: "꿈꾸는 새싹 2",
    age: "7세",
    accent: "#7C5CE6",
    stage: "#F3F0FE",
    desc: (
      <>
        듣기와 말하기, 읽기와 쓰기,
        <br />
        생각하기의 기본 다지기
      </>
    ),
    src: "https://cdn.hanuribook.com/img/cover/level1_02.jpg",
    w: 400,
    h: 533,
  },
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden rounded-t-none rounded-b-[32px] bg-[linear-gradient(180deg,#F27BAA_0%,#E9578F_100%)] px-0 pt-14 pb-10 lg:pt-24 lg:pb-20"
      aria-labelledby="k-hero"
    >
      {/* 배경 장식 이미지(투명 PNG 색종이·별 무늬): 분홍 그라데이션 위에 반복 없이 한 장, 투명도 40%
          - 모바일·태블릿: 화면 너비의 95%로 위쪽 가운데에 둠(너비 기준으로 맞춰 별·색종이가 보이게 함)
          - 데스크톱: 너비 900px로 위쪽 가운데(예전 cover보다 작게 — 무늬 크기 축소) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[url(https://cdn.hanuribook.com/img/hanuribook/kinder_hero.png)] bg-top bg-no-repeat [background-size:95%_auto] opacity-40 select-none lg:[background-size:900px_auto]"
        aria-hidden="true"
      />
      <div className="relative mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center lg:gap-5">
        <h1 className="m-0" id="k-hero">
          {/* 교재 로고(타이틀) 모션: 페이지가 열릴 때 통통 튀듯 나타남(pop-in) → 이어서 교재 카드가 떠오름 */}
          <img
            className="mx-auto block h-24 w-auto max-w-full animate-pop-in motion-reduce:animate-none lg:h-44"
            src="https://cdn.hanuribook.com/img/logo/level1.png"
            width={256}
            height={169}
            alt="꿈꾸는 새싹"
          />
        </h1>
        {/* 설명글: 글자색은 라벨 배경색(공통 섹션 라벨의 연분홍 #FDE7F0) — 박스 없이 두 줄
            디자인: '창의독서'만 흰 글자 + 아래쪽 진분홍 형광펜(반투명), 둘째 줄 양옆에 작은 흰 반짝이(장식 — 화면 읽기에서 숨김) */}
        <p className="mx-0 -mt-1 mb-2 flex flex-col items-center break-keep">
          <span className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] text-[#FDE7F0] lg:text-[28px]">
            상상력과 언어 감각 키워주는
          </span>
          <span className="flex items-center gap-1.5 text-[18px] leading-[1.4] font-bold tracking-[-0.03em] text-[#FDE7F0] lg:gap-2.5 lg:text-[28px]">
            <svg className="h-3.5 w-3.5 flex-none fill-white lg:h-5 lg:w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 1.5c.6 5 2.5 8.9 10.5 10.5-8 1.6-9.9 5.5-10.5 10.5C11.4 17.5 9.5 13.6 1.5 12 9.5 10.4 11.4 6.5 12 1.5Z" />
            </svg>
            <span>
              <span className="px-1 text-white [background:linear-gradient(transparent_58%,rgba(184,50,106,0.55)_58%)]">창의독서</span> 프로그램
            </span>
            <svg className="h-3.5 w-3.5 flex-none fill-white lg:h-5 lg:w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 1.5c.6 5 2.5 8.9 10.5 10.5-8 1.6-9.9 5.5-10.5 10.5C11.4 17.5 9.5 13.6 1.5 12 9.5 10.4 11.4 6.5 12 1.5Z" />
            </svg>
          </span>
        </p>
        <div className="grid w-full max-w-[720px] grid-cols-2 gap-3 lg:gap-5">
          {BOOKS.map((b, i) => (
            // 모션: 페이지가 열릴 때 카드가 차례로 떠오르기
            <div
              key={b.title}
              className="flex animate-card-rise motion-reduce:animate-none"
              style={{ animationDelay: `${300 + i * 150}ms` }}
            >
            <article
              className="flex w-full flex-col rounded-[24px] bg-white p-2.5 shadow-[0_12px_30px_rgba(120,20,60,0.2)] lg:rounded-[28px] lg:p-3.5"
            >
              {/* 표지 진열 영역 (카드별 연한 강조색) */}
              <div
                className="relative flex flex-col items-center rounded-[18px] px-3 py-4 lg:rounded-[22px] lg:px-6 lg:py-7"
                style={{ background: b.stage }}
              >
                <div className="relative">
                  <img
                    className="block h-28 w-auto max-w-full rounded-[3px] outline outline-1 -outline-offset-1 outline-black/10 sm:h-48 lg:h-64"
                    src={b.src}
                    width={b.w}
                    height={b.h}
                    alt={`${b.title} 교재 표지`}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col items-center px-0.5 pt-4 pb-2 lg:px-3 lg:pt-5 lg:pb-3">
                <strong className="text-[17px] text-[#1F1F1F] lg:text-[22px]">{b.title}</strong>
                <span className="mt-0.5 text-[15px] font-bold lg:text-[18px]" style={{ color: b.accent }}>
                  {`${b.age} 권장`}
                </span>
                <span className="my-3 h-px w-full bg-[#EEEEEE] lg:my-4" aria-hidden="true" />
                {/* 모바일: 좌우 여백을 줄이고(카드 안쪽 여백까지 활용) 자간을 살짝 좁혀 한 줄이 중간에 끊기지 않게 함.
                    그래도 좁은 화면에서 넘치면 단어 단위로만 줄바꿈(break-keep) */}
                <span className="-mx-1.5 block text-[15px] leading-[1.55] tracking-[-0.04em] break-keep text-[#333333] lg:mx-0 lg:text-[17px] lg:tracking-normal">
                  {b.desc}
                </span>
              </div>
            </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
