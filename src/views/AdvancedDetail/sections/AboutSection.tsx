import { Fragment } from "react";
import type { AdvancedCourse } from "../advancedData";

/**
 * 설명 섹션(예: 과학탐탐): 단기특강 설명 박스와 같은 모양
 * 연한 과정색 둥근 박스, 가운데 정렬 — 제목(진한 과정색) → 설명글 → 흰 알약 줄 '교재 구성'
 * 문구 속 | 는 데스크톱에서만 줄바꿈
 */
export default function AboutSection({ d, grade }: { d: AdvancedCourse; grade: string }) {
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
        {/* 대상 → 교재 구성: 흰 박스 하나 안에 줄을 위아래로, 왼쪽 정렬 — 라벨은 같은 너비 알약이라 두 줄의 라벨 · 내용 시작 위치가 맞음 */}
        <dl className="relative mx-auto mt-5 mb-0 box-border flex w-fit max-w-full flex-col gap-2.5 rounded-[16px] bg-white px-4 py-4 text-left lg:mt-7 lg:gap-3 lg:rounded-[20px] lg:px-7 lg:py-5">
          {[
            ["대상", grade],
            ["교재 구성", kit],
          ].map(([k, v]) => (
            <div key={k} className="flex items-start gap-3 lg:gap-4">
              <dt
                className="inline-flex w-[76px] flex-none items-center justify-center rounded-full py-0.5 text-[14px] leading-[1.5] font-bold lg:w-[84px] lg:text-[15px]"
                style={{ background: `${d.accent}26`, color: d.strong }}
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
