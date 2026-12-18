// 히어로 교재 2권(꿈꾸는 새싹 1 · 2 표지) — 고등 · 중등 히어로와 같은 부채꼴 겹침 배치 · 모션
// 권장 연령 · 목표는 아래 '주요 특징' 카드(대상 · 목표)로 옮김
const BOOKS = [
  { title: "꿈꾸는 새싹 1", src: "https://cdn.hanuribook.com/img/cover/level1_01.jpg", w: 400, h: 533 },
  { title: "꿈꾸는 새싹 2", src: "https://cdn.hanuribook.com/img/cover/level1_02.jpg", w: 400, h: 533 },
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
          {/* 교재 로고(타이틀) 모션: 페이지가 열릴 때 통통 튀듯 나타남(pop-in) → 이어서 교재 표지가 차례로 미끄러져 나타남 */}
          <img
            className="mx-auto block h-24 w-auto max-w-full animate-pop-in motion-reduce:animate-none lg:h-44"
            src="https://cdn.hanuribook.com/img/logo/level1.png"
            width={256}
            height={169}
            alt="꿈꾸는 새싹"
          />
        </h1>
        {/* 설명글: 글자색은 라벨 배경색(공통 섹션 라벨의 연분홍 #FDE7F0) — 박스 없이 두 줄
            두 줄 모두 같은 스타일(장식 없음) */}
        <p className="mx-0 -mt-1 mb-2 flex flex-col items-center break-keep">
          <span className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] text-[#FDE7F0] lg:text-[28px]">
            상상력과 언어 감각 키워주는
          </span>
          <span className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] text-[#FDE7F0] lg:text-[28px]">
            창의독서 프로그램
          </span>
        </p>
        {/* 교재 2권: 부채꼴로 겹쳐 놓음(왼쪽 1권이 앞, 두 권이 바깥쪽으로 ±5도 기울어 조금씩 겹침)
            모션: 오른쪽에서 미끄러지며 나타남(1초) — 0.5초 간격으로 차례로. 동작 줄이기 설정 시 없음 */}
        <div className="relative mx-auto my-1 w-[90%] max-w-[420px] lg:my-2 lg:max-w-[540px]">
          {/* 교재 왼쪽 아래 캐릭터(kinder_cha_04): 통통 튀며 착지할 때 살짝 찌그러지는 반복 모션(way-float-c)
              1권 표지 왼쪽 아래 모서리에 살짝 걸치게. 장식이라 화면 읽기에서 숨김, 동작 줄이기 설정 시 멈춤 */}
          <img
            className="pointer-events-none absolute -bottom-2 -left-[4%] z-20 block h-20 w-auto animate-way-float-c select-none motion-reduce:animate-none lg:-bottom-4 lg:-left-[18%] lg:h-36"
            src="https://cdn.hanuribook.com/img/icon/kinder_cha_04.png"
            width={500}
            height={348}
            alt=""
            aria-hidden="true"
          />          <div className="relative pt-[64%]">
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
                  alt={`${b.title} 교재 표지`}
                />
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
