import SectionLabel from "@/components/common/SectionLabel";

const EFFECTS = [
  {
    title: "균형 있는 언어 활동",
    desc: "듣기, 읽기의 이해 영역과 말하기, 쓰기의 표현 영역의 균형 있는 국어 활동을 통하여 언어를 효과적으로 익힙니다.",
  },
  {
    title: "그림책 깊이 읽기",
    desc: "작가의 그림 표현에 대한 이해, 장면의 흐름에서 읽어낼 수 있는 그림책의 특징 등을 파악하여 그림책을 보다 깊이 읽고 감상합니다.",
  },
  {
    title: "인성 교육 활동",
    desc: "옛이야기에 담긴 다양한 주제를 이해하고, 이를 바탕으로 마음이 건강한 어린이로 자라는 데에 꼭 필요한 인성을 기릅니다.",
  },
  {
    title: "어휘력 확장 활동",
    desc: "상황별 · 주제별 다양한 어휘를 익히고 활용하는 연습을 통해 일상에서 응용할 수 있는 어휘력을 기릅니다.",
  },
];
// 사진 아이콘(카드 번호별): 원 안에 필요한 부분만 보이도록 배경 확대(size)·위치(pos) 지정
const PHOTOS: Record<number, { src: string; alt: string; size: string; pos: string }> = {
  // 균형 있는 언어 활동: 사진(1200x800)에서 연필 잡은 손 부분(약 300px 정사각형)
  0: {
    src: "https://cdn.hanuribook.com/img/hanuribook/teacher_02.jpg",
    alt: "연필을 잡고 글을 쓰는 아이의 손",
    size: "400% auto",
    pos: "17.8% 100%",
  },
  // 그림책 깊이 읽기: 사진(800x533)에서 펼친 책 부분. 책이 사진 아래쪽 끝에 있어 원 아래쪽에 맞춰 최대한 가운데로
  1: {
    src: "https://cdn.hanuribook.com/img/hanuribook/reading_01.jpg",
    alt: "펼친 그림책을 읽는 아이",
    size: "348% auto",
    pos: "57% 100%",
  },
};
export default function EffectsSection() {
  return (
    <section className="relative mt-13 bg-[#FDEEF4] px-0 py-10 lg:mt-24 lg:pt-16 lg:pb-20" aria-labelledby="k-eff">
      {/* 장식 캐릭터: 섹션 오른쪽 아래(본문 너비 오른쪽 끝 기준).
          섹션 아래 여백 + 다음(영상) 섹션 위 여백에 걸쳐 놓여 카드·글과 겹치지 않음 */}
      <img
        className="pointer-events-none absolute right-[max(20px,calc((100%_-_1200px)/2_+_20px))] -bottom-10 z-10 block h-16 w-auto select-none lg:-bottom-16 lg:h-32"
        src="https://cdn.hanuribook.com/img/icon/kinder_cha_03.png"
        width={539}
        height={657}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <div className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-4 px-5 lg:gap-7">
        <div className="text-center">
          <SectionLabel bg="#FFFFFF">학습 효과</SectionLabel>
          <h2 className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold lg:text-[34px]" id="k-eff">
            독서 습관, 초등 학업 준비
          </h2>
          <p className="m-0 text-[15px] leading-[1.6] text-[#333333] lg:text-[18px]">
            듣기와 말하기, 읽기와 쓰기, 생각하기 능력을 통합하여
            <br />
            아이의 첫 학업 습관을 단단히 완성합니다.
          </p>
        </div>
        {/* 학습 효과 카드: 위 분홍 원 아이콘 + 가운데 정렬 제목·설명. 모바일 1열(세로) / 데스크톱 4열 */}
        <ol className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 text-center lg:grid-cols-4 lg:gap-4">
          {EFFECTS.map((it, i) => (
            <li
              key={it.title}
              className="box-border flex flex-col items-center gap-2.5 rounded-[18px] bg-white px-3.5 pt-5 pb-5 shadow-[0_6px_16px_rgba(0,0,0,0.05)] lg:gap-3 lg:rounded-[22px] lg:px-6 lg:pt-8 lg:pb-8"
            >
              {PHOTOS[i] ? (
                <span
                  className="block h-28 w-28 flex-none rounded-[50%] bg-[#D63F7C] lg:h-36 lg:w-36"
                  role="img"
                  aria-label={PHOTOS[i].alt}
                  style={{
                    backgroundImage: `url(${PHOTOS[i].src})`,
                    backgroundSize: PHOTOS[i].size,
                    backgroundPosition: PHOTOS[i].pos,
                    backgroundRepeat: "no-repeat",
                  }}
                />
              ) : (
                <span className="flex h-28 w-28 flex-none items-center justify-center rounded-[50%] bg-[#D63F7C] text-white lg:h-36 lg:w-36">
                  <EffectIcon n={i} />
                </span>
              )}
              <strong className="mt-1 text-[17px] font-extrabold break-keep text-[#1F1F1F] lg:text-[20px]">{it.title}</strong>
              <p className="m-0 text-[14px] leading-[1.6] break-keep text-[#333333] lg:text-[16px]">{it.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// 학습 효과 아이콘(흰 선): 0 말풍선(언어) · 1 펼친 책(그림책) · 2 하트(인성) · 3 자음 'ㄱㄴ'(어휘)
function EffectIcon({ n }: { n: number }) {
  const common = {
    className: "block h-14 w-14 lg:h-18 lg:w-18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (n === 0)
    return (
      <svg {...common}>
        <path d="M4 5h16v10H9l-5 4z" />
        <path d="M8 9h8M8 12h5" />
      </svg>
    );
  if (n === 1)
    return (
      <svg {...common}>
        <path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z" />
        <path d="M12 6v13" />
      </svg>
    );
  if (n === 2)
    return (
      <svg {...common}>
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
      </svg>
    );
  return (
    <svg {...common} strokeWidth={2.4}>
      {/* 자음 ㄱ · ㄴ 을 선으로 그림(글꼴의 자모 글자는 작게 렌더링되어 사용하지 않음) */}
      <path d="M3 6.5h7.5v11" />
      <path d="M13.5 6.5v11H21" />
    </svg>
  );
}