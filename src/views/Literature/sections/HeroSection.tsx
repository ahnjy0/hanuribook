/**
 * 고등 문학 히어로: 중등 소크라테스 히어로와 같은 구성(가운데 정렬, 라벨 → 로고 제목 → 핵심 문구 → 교재 표지)
 * 대상 · 교재 구성은 아래 설명 섹션(AboutSection)으로 옮김
 * 로고 이미지(846×257)가 검정 글자 + 투명 배경이라, 진한 남색 대신 밝은 하늘빛 남색 배경에 진한 글자를 씀
 */
// 히어로 교재 2권(소클 고등 문학 1 · 2 표지)
const BOOKS = [
  { src: "https://cdn.hanuribook.com/img/cover/level6_01.jpg", w: 400, h: 550 },
  { src: "https://cdn.hanuribook.com/img/cover/level6_02.jpg", w: 400, h: 541 },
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
        {/* 설명글: 라운드 박스(반투명 흰 바탕 + 옅은 하늘빛 테두리)로 감싸 짙은 배경 위에서 돋보이게 */}
        <p
          className="mx-0 -mt-1 mb-2 box-border flex flex-col items-center gap-1 border border-solid px-4 py-1.5 break-keep lg:gap-1.5 lg:px-6 lg:py-2"
          style={{ borderRadius: 50, background: "rgba(255,255,255,0.1)", borderColor: "rgba(169,193,245,0.45)" }}
        >
          <span className="text-[16px] leading-[1.4] font-bold tracking-[-0.03em] text-[#A9C1F5] lg:text-[22px]">
            심층 독서 · 논구술로 내신 · 입시 대비
          </span>
        </p>
        {/* 교재 2권: 중등 소크라테스 · 단기특강 히어로와 같은 부채꼴 배치 · 모션
            2권이라 왼쪽(1권)이 앞, 두 권이 바깥쪽으로 ±5도 기울어 조금씩 겹침
            모션: 오른쪽에서 미끄러지며 나타남(1초) — 0.5초 간격으로 차례로. 동작 줄이기 설정 시 없음 */}
        <div className="mx-auto my-1 w-full max-w-[480px] lg:my-2 lg:max-w-[620px]">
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
      </div>
    </section>
  );
}
