import { Fragment } from "react";

/**
 * 설명 섹션: 고등 문학 · 초등심화 상세 설명 섹션과 같은 모양
 * 연한 보라 둥근 박스, 가운데 정렬 — 제목(보라) → 설명글 → 흰 박스(대상 · 교재 구성, 같은 너비 알약 라벨로 정렬)
 * 문구 속 | 는 데스크톱에서만 줄바꿈
 */
const ACCENT = "#494FAA"; // 중등 페이지 주요 색(부드러운 퍼플)
const SOFT = "#EFF0FA";
const TITLE = "소크라테스는,";
const TEXT =
  "중학생의 읽기와 생각하는 힘을 체계적으로 키우는 독서토론논술 프로그램입니다. |교과연계 비문학 독해, 문학 독해, 계열 독서토론, IB(국제 바칼로레아) 기반 독서논술을 단계적으로 구성하여 중등 내신에 필요한 학습 역량과 고등 학습 및 수능으로 이어지는 독해력을 기릅니다.";
// 교재 구성: 히어로 정보 박스에서 옮겨 옴
const ROWS: [string, string][] = [
  ["대상", "중1 ~ 중3"],
  ["교재 구성", "워크북 1권, 필독서 2권, 보조 필독서(별매), 포트폴리오"],
];

export default function AboutSection() {
  return (
    <section className="mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center px-5 pt-13 lg:pt-24" aria-label="소크라테스 소개">
      <figure
        className="relative m-0 box-border w-full max-w-[840px] rounded-[22px] px-6 py-8 text-center lg:rounded-[28px] lg:px-12 lg:py-11"
        style={{ background: SOFT }}
      >
        <blockquote className="relative m-0 text-[16px] leading-[1.75] font-medium break-keep text-[#333333] lg:text-[20px]">
          <b className="mb-1 block text-[19px] leading-[1.5] font-extrabold lg:mb-2 lg:text-[26px]" style={{ color: ACCENT }}>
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
                style={{ background: `${ACCENT}26`, color: ACCENT }}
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
