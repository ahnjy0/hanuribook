/**
 * 중고등정규 히어로: 유아정규 히어로와 같은 정렬(가운데 정렬, 제목 → 설명글 → 교재)
 * 교재 구성은 아래 설명 섹션(AboutSection)으로 옮김
 * 색: 중등 페이지 주요 색 부드러운 퍼플 — 배경은 남보라 입체 도형 이미지(socrates_hero.jpg, 꽉 채움)를 원래 진하기 그대로, 흰 글자 · 강조는 밝은 보라
 */

// 히어로 교재 3권(소크라테스 1~3단계 표지) — 단기특강 비문학(똑독해) 히어로와 같은 부채꼴 배치 · 모션
const BOOKS = [
  { src: "https://cdn.hanuribook.com/img/cover/level5_01.jpg", w: 400, h: 533 },
  { src: "https://cdn.hanuribook.com/img/cover/level5_02.jpg", w: 400, h: 533 },
  { src: "https://cdn.hanuribook.com/img/cover/level5_03.jpg", w: 400, h: 533 },
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden rounded-t-none rounded-b-[32px] px-0 pt-14 pb-10 text-white lg:pt-24 lg:pb-20"
      aria-labelledby="m-h"
    >
      {/* 배경 이미지: 고등 히어로와 같게 배경색 없이 원래 진하기 그대로(100%) 깔기 — 장식이라 화면 읽기에서 숨김 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[url(https://cdn.hanuribook.com/img/hanuribook/socrates_hero.jpg)] bg-cover bg-center bg-no-repeat"
        aria-hidden="true"
      />
      <div className="relative mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center lg:gap-5">
        {/* 제목: 소크라테스 로고 이미지(흰 글자, 473×110) — 유아정규 히어로처럼 h1 안에 로고, 대체 글로 과정명 */}
        <h1 className="m-0" id="m-h">
          <img
            // 모션: 페이지가 열릴 때 로고가 통통 튀듯 나타남(pop-in)
            className="mx-auto block h-14 w-auto max-w-full animate-pop-in motion-reduce:animate-none lg:h-[84px]"
            src="https://cdn.hanuribook.com/img/hanuribook/middle_logo.png"
            width={473}
            height={110}
            alt="소크라테스"
          />
        </h1>
        {/* 설명글: 핵심 문구(크고 굵게) — 라운드 박스(반투명 흰 바탕 + 옅은 흰 테두리)로 감싸 짙은 배경 위에서 돋보이게 */}
        <p
          className="mx-0 -mt-1 mb-2 box-border flex flex-col items-center gap-1 border border-solid px-5 py-2.5 break-keep lg:gap-1.5 lg:px-8 lg:py-3"
          style={{ borderRadius: 50, background: "rgba(255,255,255,0.1)", borderColor: "rgba(182,189,251,0.45)" }}
        >
          <span className="text-[16px] leading-[1.4] font-bold tracking-[-0.03em] text-[#b6bdfb] lg:text-[22px]">
            중등 내신 대비 단계별 독해 훈련
          </span>
        </p>
        {/* 교재 나열: 단기특강 비문학(똑독해) 히어로와 같음 — 눕힌 표지를 부채꼴로 펼쳐 겹침
            가운데 권(2단계)이 맨 앞 · 똑바로, 양옆 권은 아래 가운데를 축으로 바깥쪽으로 기울고(±10도) 조금 낮게
            모션: 오른쪽에서 미끄러지며 나타남(1초) — 0.5초 간격으로 차례로. 동작 줄이기 설정 시 없음 */}
        {/* 표지 3권: 양옆 권이 기울어 화면 끝에 닿지 않도록 모바일 폭을 90%로(좌우 여백 확보) */}
        <div className="mx-auto my-1 w-[90%] max-w-[480px] lg:my-2 lg:max-w-[620px]">
          <div className="relative pt-[64%]">
            {BOOKS.map((b, i) => {
              const n = BOOKS.length;
              const mid = (n - 1) / 2;
              const off = i - mid;
              const front = i === Math.floor(mid);
              return (
                <img
                  key={b.src}
                  className={`absolute box-border block aspect-[448/602] h-auto w-[40%] origin-bottom animate-book-in rounded-[4px] border border-solid border-[rgba(0,0,0,0.1)] object-cover motion-reduce:animate-none ${
                    front ? "shadow-[-8px_0_12px_-6px_rgba(0,0,0,0.25),8px_0_12px_-6px_rgba(0,0,0,0.25)]" : ""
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
                  alt={`소크라테스 ${i + 1}단계 교재 표지`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
