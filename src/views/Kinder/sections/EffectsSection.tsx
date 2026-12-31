import SectionLabel from "@/components/common/SectionLabel";

// 학습 효과 4가지: title = 핵심어, desc 안의 em 부분은 굵게
const EFFECTS = [
  {
    title: "독서",
    desc: "매월 문학 그림책, 정보 그림책, 옛이야기를 읽으며 다양한 책에 관심과 흥미를 키웁니다.",
    em: "다양한 책에 관심과 흥미",
  },
  {
    title: "습관",
    desc: "옛이야기를 읽으며 바른 생활 습관과 가치관을 형성하여 인성을 키웁니다.",
    em: "바른 생활 습관",
  },
  {
    title: "언어",
    desc: "듣기, 읽기, 쓰기, 말하기 활동을 통해 균형있는 언어 발달과 언어 감각을 키웁니다.",
    em: "균형있는 언어 발달",
  },
  {
    title: "교과",
    desc: "누리과정 연계, 초등 교과 연계 활동을 통해 단계적으로 초등 교육 과정을 준비합니다.",
    em: "초등 교육 과정",
  },
];

/** 문장 속 em 부분만 굵게 */
function withEm(text: string, em: string) {
  const i = text.indexOf(em);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <strong className="font-extrabold">{em}</strong>
      {text.slice(i + em.length)}
    </>
  );
}

const PINK = "#D63F7C"; // 유아정규 강조색(라벨 글자 · 카드 타이틀)
const BAND = "#FCE4EC"; // 학습 효과 띠 배경(연한 분홍)

/**
 * 학습 효과: 단기특강 어휘(다다어휘) 페이지 '학습 효과'와 같은 모양
 * 연한 분홍 띠(전체 폭) + 가운데 흰 라벨 · 진한 글자 제목 · 회색 설명
 * 흰 카드: 위 왼쪽 큰 분홍 타이틀(핵심어) → 설명. 모바일 1열 / 태블릿 2열 / 데스크톱 4열
 */
export default function EffectsSection() {
  return (
    <section className="relative mt-13 px-0 py-10 lg:mt-24 lg:py-20" style={{ background: BAND }} aria-labelledby="k-eff">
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
      <div className="mx-auto my-0 box-border flex max-w-[860px] flex-col items-center gap-3 px-5 text-center lg:gap-4">
        <SectionLabel color={PINK} bg="#FFFFFF">
          학습 효과
        </SectionLabel>
        <h2 className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold break-keep text-[#1F1F1F] lg:text-[34px]" id="k-eff">
          독서 습관, 초등 학업 준비
        </h2>
        <p className="m-0 text-[15px] leading-[1.6] break-keep lg:text-[18px]" style={{ color: "#555555" }}>
          듣기와 말하기, 읽기와 쓰기, 생각하기 능력을 통합하여
          <br />
          아이의 첫 학업 습관을 단단히 완성합니다.
        </p>
      </div>
      <ol className="mx-auto mt-6 mb-0 box-border grid max-w-[1200px] list-none grid-cols-1 gap-3 px-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
        {EFFECTS.map((it) => (
          <li
            key={it.title}
            className="flex flex-col items-start gap-3 rounded-[20px] bg-white px-5 py-6 lg:gap-4 lg:rounded-[24px] lg:px-7 lg:py-8"
          >
            {/* 번호 자리에 핵심어 타이틀(큰 분홍 글자) */}
            <strong className="text-[30px] leading-none font-extrabold tracking-[-0.02em] lg:text-[44px]" style={{ color: PINK }}>
              {it.title}
            </strong>
            <p className="m-0 text-[15px] leading-[1.6] break-keep text-[#1F1F1F] lg:text-[17px]">{withEm(it.desc, it.em)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}