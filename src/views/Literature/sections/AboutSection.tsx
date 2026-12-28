import { Fragment } from "react";
import { LIT } from "../theme";

/**
 * 설명 섹션: 초등심화 상세 설명 섹션과 같은 모양
 * 연한 남색 둥근 박스, 가운데 정렬 — 제목(진한 남색) → 설명글 → 흰 박스(대상 · 교재 구성, 같은 너비 알약 라벨로 정렬)
 * 문구 속 | 는 데스크톱에서만 줄바꿈
 */
const TITLE = "소클 고등 문학은,";
const TEXT =
  "국어 문학의 갈래별 학습 원리를 기본 개념부터 실전까지 체계적으로 익혀 |고등학교 국어 내신, 수능, 논술 · 구술을 대비할 수 있는 ‘고등 문학 프로그램’입니다.";
const ROWS: [string, React.ReactNode][] = [
  ["대상", "(중3~) 고등학생"],
  [
    "교재 구성",
    <>
      교재 1권, 필독서 1권 + 교재 내 별지<span className="text-[#6B6B6B]">(수능형 문제 및 수행평가 활동지 등)</span>
    </>,
  ],
];

export default function AboutSection() {
  return (
    <section className="mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center px-5 pt-13 lg:pt-24" aria-label="소클 고등 문학 소개">
      <figure
        className="relative m-0 box-border w-full max-w-[840px] rounded-[22px] px-6 py-8 text-center lg:rounded-[28px] lg:px-12 lg:py-11"
        style={{ background: LIT.soft }}
      >
        <blockquote className="relative m-0 text-[16px] leading-[1.75] font-medium break-keep text-[#333333] lg:text-[20px]">
          <b className="mb-1 block text-[19px] leading-[1.5] font-extrabold lg:mb-2 lg:text-[26px]" style={{ color: LIT.dark }}>
            {TITLE}
          </b>
          {TEXT.split("|").map((part, i) => (
            <Fragment key={i}>
              {i > 0 && <br className="hidden lg:inline" />}
              {part}
            </Fragment>
          ))}
        </blockquote>
        {/* 대상 → 교재 구성: 흰 박스 하나 안에 줄을 위아래로, 왼쪽 정렬 — 같은 너비 알약 라벨이라 두 줄의 시작 위치가 맞음 */}
        <dl className="relative mx-auto mt-5 mb-0 box-border flex w-fit max-w-full flex-col gap-2.5 rounded-[16px] bg-white px-4 py-4 text-left lg:mt-7 lg:gap-3 lg:rounded-[20px] lg:px-7 lg:py-5">
          {ROWS.map(([k, v]) => (
            <div key={k} className="flex items-start gap-3 lg:gap-4">
              <dt
                className="inline-flex w-[76px] flex-none items-center justify-center rounded-full py-0.5 text-[14px] leading-[1.5] font-bold lg:w-[84px] lg:text-[15px]"
                style={{ background: `${LIT.accent}26`, color: LIT.dark }}
              >
                {k}
              </dt>
              <dd className="m-0 min-w-0 pt-px text-[15px] leading-[1.5] font-semibold break-keep text-[#333333] lg:text-[17px]">{v}</dd>
            </div>
          ))}
        </dl>
      </figure>
    </section>
  );
}
