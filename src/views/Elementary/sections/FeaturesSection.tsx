import TitleIcon from "@/views/Program/sections/TitleIcon";

/** 프로그램의 특징 6가지 */
const FEATURES = [
  {
    title: "문해력 향상 훈련",
    desc: "다양한 어휘, 문법, 요약하기, 속담, 한자성어 등 필수 국어 지식 익히기와 미시적 독해 전략 활용 활동을 합니다.",
  },
  {
    title: "필독서를 통한 사고력 확장",
    desc: "읽은 책을 바탕으로 사고를 확장하여 글을 쓰고 토의·토론을 하며 주제에 대하여 더 깊이 생각해 보는 나선형 활동을 합니다.",
  },
  {
    title: "사고력 발달을 위한 독서 토의·토론",
    desc: "독서한 내용에 대해 여러 차원에서 생각하고 느낌, 의견을 나눔으로써 더욱 수준 높은 독서가 되도록 능동적으로 소통합니다.",
  },
  {
    title: "문제 해결력을 기르는 자기주도학습",
    desc: "어린이 스스로 문제의식을 갖고 책을 읽고 문제를 해결할 수 있도록 자기주도적 활동을 체계적으로 훈련합니다.",
  },
  {
    title: "멀티미디어 활용",
    desc: "QR 코드 등의 멀티미디어를 활용하여 흥미진진하고 입체적인 독서 토의·토론 탐구 활동을 진행합니다.",
  },
  {
    title: "온라인 연계 활동",
    desc: "어린이들이 읽는 필독서와 연계하여 책의 내용을 확인하고 이해도를 점검할 수 있는 독서 퀴즈를 매월 제공합니다.",
  },
];

/**
 * 프로그램의 특징 카드(링크 없음, 보기 전용)
 * 카드 디자인: 주황 숫자 박스 + 큰 제목(강조) → 설명(한 단계 옅은 회색), 흰 바탕 + 연한 테두리
 * 모바일 1열 · 태블릿 2열 · 데스크톱 3열
 */
export default function FeaturesSection() {
  return (
    <section
      // 페이지 마지막 섹션이라 푸터와의 간격(아래 여백)을 둠
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-12 pb-12 lg:gap-5 lg:pt-24 lg:pb-24"
      aria-labelledby="e-feat"
    >
      <h2 className="m-0 flex items-center gap-2.5 text-[22px] font-extrabold lg:gap-3 lg:text-[30px]" id="e-feat">
        {/* 제목 아이콘: 한우리선생님 '한우리 선생님의 특징'과 같은 주황 타일 + 별 */}
        <TitleIcon kind="features" />
        프로그램의 특징
      </h2>
      <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {FEATURES.map((f, i) => (
          <li
            key={f.title}
            className="flex flex-col gap-3 rounded-[20px] border border-solid border-[#EFEFEF] bg-white p-5 lg:gap-4 lg:rounded-[24px] lg:p-7"
          >
            <strong className="flex items-start gap-2 text-[19px] leading-[1.35] font-extrabold tracking-[-0.03em] break-keep text-[#1F1F1F] lg:gap-2.5 lg:text-[23px]">
              {/* 포인트: 주황 숫자 박스(1~6, 제목 첫 줄 가운데 높이에 맞춤). 목록 번호(ol)와 같은 내용이라 화면 읽기에서 숨김 */}
              <span
                className="mt-[1px] flex h-6 w-6 flex-none items-center justify-center rounded-[7px] bg-[#F26522] text-[14px] leading-none font-extrabold tracking-normal text-white lg:mt-[1px] lg:h-[29px] lg:w-[29px] lg:rounded-[8px] lg:text-[16px]"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              {/* '토의·토론'이 가운뎃점에서 줄바꿈되지 않게 가운뎃점 앞뒤를 붙임(단어 이음 문자) */}
              <span>{f.title.replace(/·/g, "\u2060·\u2060")}</span>
            </strong>
            <p className="m-0 text-[14px] leading-[1.7] break-keep text-[#555555] lg:text-[16px]">{f.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
