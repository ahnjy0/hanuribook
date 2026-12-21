import type { ElementaryCourse } from "../elementaryData";

export default function HeroSection({ d }: { d: ElementaryCourse }) {
  return (
    <section
      className="relative overflow-hidden rounded-t-none rounded-b-[32px] px-0 pt-14 pb-10 lg:pt-24 lg:pb-20"
      style={{ background: d.heroBg }}
      aria-labelledby="v-hero"
    >
      {/* 배경 장식 이미지: 바둑판처럼 반복(투명도 40%), 위쪽 가운데 기준
          - 모바일·태블릿: 한 장 너비 = 화면 너비
          - 데스크톱: 한 장 너비 700px */}
      <div
        className="pointer-events-none absolute inset-0 bg-[url(https://cdn.hanuribook.com/img/hanuribook/ele_hero.png)] bg-top bg-repeat [background-size:100%_auto] opacity-40 select-none lg:[background-size:700px_auto]"
        aria-hidden="true"
      />
      <div className="relative mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center lg:gap-5">
        <h1 className="m-0 flex flex-col items-center gap-1 leading-[1.15] font-extrabold text-white" id="v-hero">
          {/* '생각하는 나무' 로고 (237×61)
              모션: 페이지가 열릴 때 로고는 통통 튀듯 나타나고(pop-in), 이어서 과정명이 아래에서 떠오름(card-rise) → 그다음 교재 카드 */}
          <img
            className="block h-10 w-auto animate-pop-in motion-reduce:animate-none lg:h-[60px]"
            src="https://cdn.hanuribook.com/img/hanuribook/ele_logo.png"
            width={237}
            height={61}
            alt="생각하는 나무"
          />
          <span
            className="animate-card-rise text-[52px] tracking-[-0.04em] motion-reduce:animate-none lg:text-[88px]"
            style={{ animationDelay: "120ms" }}
          >
            {d.name}
          </span>
        </h1>
        {/* 설명글: 두 줄 모두 같은 스타일(22/30px 굵게 — 다른 프로그램 히어로 설명글과 통일). 글자색은 배경에 맞춰 과정별로 */}
        <p className="mx-0 -mt-1 mb-2 flex flex-col items-center break-keep">
          <span className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] lg:text-[28px]" style={{ color: d.heroStrong }}>
            {d.sloganSub}
          </span>
          <span
            className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] lg:text-[28px]"
            style={{ color: d.heroStrong }}
          >
            {d.slogan}
          </span>
        </p>
        {d.heroFan ? (
          // 교재 표지 겹침(유아정규 히어로와 같은 부채꼴 배치 · 모션): 왼쪽 1권이 앞, 두 권이 바깥쪽으로 기울어 조금씩 겹침
          // 모션: 오른쪽에서 미끄러지며 나타남(1초) — 0.5초 간격으로 차례로. 동작 줄이기 설정 시 없음
          // 교재별 대상 · 목표는 주요 특징 섹션 카드에서 보여 줌
          <div className="mx-auto my-1 w-[90%] max-w-[420px] lg:my-2 lg:max-w-[540px]">
            <div className="relative pt-[64%]">
              {d.books.map((b, i) => {
                const n = d.books.length;
                const mid = (n - 1) / 2;
                const off = i - mid;
                const front = i === Math.floor(mid);
                return (
                  <img
                    key={b.src}
                    className={`absolute box-border block aspect-[448/602] h-auto w-[40%] origin-bottom animate-book-in rounded-[4px] border border-solid border-[rgba(0,0,0,0.1)] object-cover motion-reduce:animate-none ${
                      front ? "shadow-[-8px_0_12px_-6px_rgba(0,0,0,0.2),8px_0_12px_-6px_rgba(0,0,0,0.2)]" : ""
                    }`}
                    style={{
                      left: `${30 + off * 27}%`,
                      top: `${Math.abs(off) * 7}%`,
                      rotate: `${off * 10}deg`,
                      zIndex: n * 2 - Math.abs(off) * 4 - (off > 0 ? 1 : 0),
                      animationDelay: `${500 + i * 500}ms`,
                    }}
                    src={b.src}
                    width={b.w}
                    height={b.h}
                    alt={`${b.title} 교재 표지`}
                  />
                );
              })}
            </div>
          </div>
        ) : (
        <div className="grid w-full max-w-[720px] grid-cols-2 gap-3 lg:gap-5">
          {d.books.map((b, i) => (
            // 모션: 페이지가 열릴 때 카드가 차례로 떠오르기
            <div
              key={b.title}
              className="flex animate-card-rise motion-reduce:animate-none"
              style={{ animationDelay: `${300 + i * 150}ms` }}
            >
              <article
                className="flex w-full flex-col rounded-[24px] bg-white p-2.5 lg:rounded-[28px] lg:p-3.5"
                style={{ boxShadow: d.heroShadow }}
              >
                {/* 표지 진열 영역 */}
                <div
                  className="relative flex flex-col items-center rounded-[18px] px-3 py-4 lg:rounded-[22px] lg:px-6 lg:py-7"
                  style={{ background: d.soft }}
                >
                  <img
                    className="block h-28 w-auto max-w-full rounded-[3px] outline outline-1 -outline-offset-1 outline-black/10 sm:h-48 lg:h-64"
                    src={b.src}
                    width={b.w}
                    height={b.h}
                    alt={`${b.title} 교재 표지`}
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center px-0.5 pt-4 pb-2 lg:px-3 lg:pt-5 lg:pb-3">
                  <strong className="text-[17px] text-[#1F1F1F] lg:text-[22px]">{b.title}</strong>
                  <span className="mt-0.5 text-[15px] font-bold lg:text-[18px]" style={{ color: d.accent }}>
                    {b.grade}
                  </span>
                  <span className="my-3 h-px w-full bg-[#EEEEEE] lg:my-4" aria-hidden="true" />
                  <span className="block text-[15px] leading-[1.55] break-keep text-[#333333] lg:text-[17px]">
                    {b.goal}
                  </span>
                </div>
              </article>
            </div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
