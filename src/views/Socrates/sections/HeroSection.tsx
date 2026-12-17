/**
 * 중고등정규 히어로: 유아정규 히어로와 같은 정렬(가운데 정렬, 제목 → 설명글 → 교재 → 교재 구성 박스)
 * 색: 중등 페이지 주요 색 부드러운 퍼플 — 배경은 보라(#45366F) 위에 남보라 입체 도형 이미지(socrates_hero.jpg, 꽉 채움)를 반투명(45%)으로, 흰 글자 · 강조는 밝은 보라
 */

// 히어로 교재 3권(소크라테스 1~3단계 표지) — 단기특강 비문학(똑독해) 히어로와 같은 부채꼴 배치 · 모션
const BOOKS = [
  { src: "https://cdn.hanuribook.com/img/cover/level5_01.jpg", w: 400, h: 533 },
  { src: "https://cdn.hanuribook.com/img/cover/level5_02.jpg", w: 400, h: 533 },
  { src: "https://cdn.hanuribook.com/img/cover/level5_03.jpg", w: 400, h: 533 },
];

// 교재 구성(예전 본문 '교재 구성' 섹션 내용 — 히어로 정보 박스로 옮김)
const KIT = "워크북 1권, 필독서 2권, 보조 필독서(별매), 포트폴리오";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden rounded-t-none rounded-b-[32px] bg-[#45366F] px-0 pt-14 pb-10 text-white lg:pt-24 lg:pb-20"
      aria-labelledby="m-h"
    >
      {/* 배경 이미지: 보라 바탕 위에 반투명(불투명도 45%)으로 깔기 — 장식이라 화면 읽기에서 숨김 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[url(https://cdn.hanuribook.com/img/hanuribook/socrates_hero.jpg)] bg-cover bg-center bg-no-repeat opacity-45"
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
        {/* 설명글: 핵심 문구(크고 굵게) — 다른 프로그램 히어로 설명글과 같은 스타일 */}
        <p className="mx-0 -mt-1 mb-2 flex flex-col items-center gap-1 break-keep lg:gap-1.5">
          <span className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] text-white lg:text-[28px]">
            중등 내신 대비 <span className="text-[#D6C8FA]">단계별 독해 훈련</span>
          </span>
        </p>
        {/* 교재 나열: 단기특강 비문학(똑독해) 히어로와 같음 — 눕힌 표지를 부채꼴로 펼쳐 겹침
            가운데 권(2단계)이 맨 앞 · 똑바로, 양옆 권은 아래 가운데를 축으로 바깥쪽으로 기울고(±10도) 조금 낮게
            모션: 오른쪽에서 미끄러지며 나타남(1초) — 0.5초 간격으로 차례로. 동작 줄이기 설정 시 없음 */}
        <div className="mx-auto my-1 w-[90%] max-w-[420px] lg:my-2 lg:max-w-[540px]">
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
        {/* 교재 구성: 흰 박스 안에 왼쪽 알약 라벨 · 오른쪽 내용(단기특강 히어로 정보 박스와 같은 모양) */}
        <dl className="mx-0 mt-3 mb-0 box-border grid w-full max-w-[600px] grid-cols-1 gap-2.5 rounded-[18px] bg-white px-4 py-4 shadow-[0_6px_16px_rgba(0,0,0,0.05)] lg:mt-4 lg:gap-3 lg:rounded-[20px] lg:px-6 lg:py-5">
          <div className="box-border flex items-center gap-3 text-left lg:gap-4">
            <dt className="box-border inline-flex w-[84px] flex-none items-center justify-center rounded-full bg-[#F3F0FA] py-1 text-[15px] leading-[1.5] font-bold text-[#5B4596] lg:w-[96px] lg:text-[15px]">
              교재 구성
            </dt>
            <dd className="m-0 min-w-0 text-[15px] leading-[1.5] font-medium break-keep text-[#333333] lg:text-[15px]">{KIT}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
