import { Fragment } from "react";
import type { AdvancedCourse } from "../advancedData";

/**
 * 설명 섹션(예: 과학탐탐): 단기특강 설명 박스와 같은 모양
 * 연한 과정색 둥근 박스, 가운데 정렬 — 제목(진한 과정색) → 설명글 → 흰 알약 줄 '교재 구성'
 * 문구 속 | 는 데스크톱에서만 줄바꿈
 */
export default function AboutSection({ d }: { d: AdvancedCourse }) {
  if (!d.about) return null;
  const kit = d.kit.map((k) => (k.sub ? `${k.name}(${k.sub})` : k.name)).join(", ");
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center px-5 pt-13 lg:pt-24"
      aria-label={d.about.title.replace(/,$/, "")}
    >
      <figure
        className="relative m-0 box-border w-full max-w-[840px] rounded-[22px] px-6 py-8 text-center lg:rounded-[28px] lg:px-12 lg:py-11"
        style={{ background: d.soft }}
      >
        <blockquote className="relative m-0 text-[16px] leading-[1.75] font-medium break-keep text-[#333333] lg:text-[20px]">
          <b className="mb-1 block text-[19px] leading-[1.5] font-extrabold lg:mb-2 lg:text-[26px]" style={{ color: d.strong }}>
            {d.about.title}
          </b>
          {d.about.text.split("|").map((part, i) => (
            <Fragment key={i}>
              {i > 0 && <br className="hidden lg:inline" />}
              {part}
            </Fragment>
          ))}
        </blockquote>
        {/* 교재 구성: 흰 알약 줄 — 왼쪽 과정색 라벨 · 오른쪽 내용 */}
        <dl className="relative mx-auto mt-5 mb-0 box-border flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-[16px] bg-white px-4 py-3 lg:mt-7 lg:gap-x-4 lg:rounded-full lg:px-6">
          <dt
            className="inline-flex flex-none items-center rounded-full px-3 py-0.5 text-[14px] leading-[1.5] font-bold lg:text-[15px]"
            style={{ background: `${d.accent}26`, color: d.strong }}
          >
            교재 구성
          </dt>
          <dd className="m-0 text-[15px] leading-[1.5] font-semibold break-keep text-[#333333] lg:text-[17px]">{kit}</dd>
        </dl>
      </figure>
    </section>
  );
}
