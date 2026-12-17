import { LIT } from "../theme";

/**
 * 고등 문학 히어로: 중등 소크라테스 히어로와 같은 구성(가운데 정렬, 라벨 → 로고 제목 → 핵심 문구 → 교재 표지)
 * + 맨 아래 수업 정보 박스(대상 · 교재 구성)
 * 로고 이미지(846×257)가 검정 글자 + 투명 배경이라, 진한 남색 대신 밝은 하늘빛 남색 배경에 진한 글자를 씀
 */
// 히어로 교재 2권(소클 고등 문학 1 · 2 표지)
const BOOKS = [
  { src: "https://cdn.hanuribook.com/img/cover/level6_01.jpg", w: 400, h: 550 },
  { src: "https://cdn.hanuribook.com/img/cover/level6_02.jpg", w: 400, h: 541 },
];

// 수업 정보: [항목명, 내용]
const INFO: [string, React.ReactNode][] = [
  ["대상", "(중3~) 고등학생"],
  [
    "교재 구성",
    <>
      교재 1권, 필독서 1권 + 교재 내 별지
      <span className="ml-1 text-[15px] font-normal text-[#6B6B6B] lg:text-[15px]">(수능형 문제 및 수행평가 활동지 등)</span>
    </>,
  ],
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden rounded-t-none rounded-b-[32px] px-0 pt-14 pb-10 lg:pt-24 lg:pb-20"
      aria-labelledby="l-h"
    >
      {/* 배경 이미지(literature_hero.jpg, 짙은 남색 + 반짝이 점) — 진하게(80%) 깔고, 그 위 로고 · 설명글은 흰색으로 바꿔 잘 읽히게. 장식이라 화면 읽기에서 숨김 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[url(https://cdn.hanuribook.com/img/hanuribook/literature_hero.jpg)] bg-cover bg-center bg-no-repeat opacity-80"
        aria-hidden="true"
      />
      <div className="relative mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center lg:gap-5">
        {/* 제목: 소클 고등 문학 로고 이미지 — 소크라테스처럼 h1 안에 로고, 대체 글로 과정명.
            모션: 페이지가 열릴 때 통통 튀듯 나타남(pop-in) */}
        <h1 className="m-0" id="l-h">
          <img
            className="mx-auto block h-[72px] w-auto max-w-full invert hue-rotate-180 animate-pop-in motion-reduce:animate-none lg:h-[104px]"
            src="https://cdn.hanuribook.com/img/hanuribook/logo_level6_02.png"
            width={846}
            height={257}
            alt="소클 고등 문학"
          />
        </h1>
        <p className="mx-0 -mt-1 mb-2 flex flex-col items-center gap-1 break-keep lg:gap-1.5">
          <span className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] text-white lg:text-[28px]">
            심층 독서 · 논구술로 <span className="text-[#A9C1F5]">내신 · 입시 대비</span>
          </span>
        </p>
        {/* 교재 2권: 중등 소크라테스 · 단기특강 히어로와 같은 부채꼴 배치 · 모션
            2권이라 왼쪽(1권)이 앞, 두 권이 바깥쪽으로 ±5도 기울어 조금씩 겹침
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
                  alt={`소클 고등 문학 ${i + 1}권 교재 표지`}
                />
              );
            })}
          </div>
        </div>
        {/* 수업 정보(대상 · 교재 구성): 다른 상세 페이지 히어로 정보 박스와 같은 모양
            흰 박스 안에 줄마다 왼쪽 알약 라벨(남색 글자 + 남색 10% 바탕) · 오른쪽 내용 */}
        <dl className="mx-0 mt-2 mb-0 box-border grid w-full max-w-[560px] grid-cols-1 gap-2.5 rounded-[18px] bg-white px-4 py-4 shadow-[0_6px_16px_rgba(0,0,0,0.05)] lg:gap-3 lg:rounded-[20px] lg:px-6 lg:py-5">
          {INFO.map(([k, v]) => (
            <div key={k} className="box-border flex items-center gap-3 text-left lg:gap-4">
              <dt
                className="box-border inline-flex w-[78px] flex-none items-center justify-center rounded-full py-1 text-[15px] leading-[1.5] font-bold lg:w-[88px] lg:text-[15px]"
                style={{ color: LIT.accent, background: `${LIT.accent}1A` }}
              >
                {k}
              </dt>
              <dd className="m-0 min-w-0 text-[15px] leading-[1.5] font-medium break-keep text-[#333333] lg:text-[15px]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
