import SectionLabel from "@/components/common/SectionLabel";
import { CourseIcon } from "@/views/Advanced/sections/CourseExplorerSection";
import type { AdvancedCourse, AdvancedId } from "../advancedData";
import DescLines from "./DescLines";
import EffectPicCards from "./EffectPicCards";

/** 상세 과정 id → 초등심화 전체 카드의 분야 아이콘 id(과학=플라스크, 한국사=기와지붕, 지리=지도, 세계사=지구본) */
const ICON_ID: Record<AdvancedId, string> = { science: "sci", history: "kh", geo: "geo", world: "wh" };

/** 학습 효과: 연한 과정색 띠 + 알약 모양 효과 카드 */
export default function EffectsSection({ d, program }: { d: AdvancedCourse; program: AdvancedId }) {
  return (
    <section
      className="relative mt-13 overflow-hidden px-0 py-10 lg:mt-24 lg:pt-16 lg:pb-20"
      // 배경 그림 투명도: 아이콘 12%, 사진 그림(effImg)은 색이 진해 20%
      style={{ background: d.soft, ["--eff-o" as string]: d.effImg ? 0.2 : 0.12 }}
      aria-labelledby="s-eff"
    >
      {/* 배경 아이콘(모바일·태블릿): 초등심화 전체 카드 배경과 같은 분야 아이콘을 띠 오른쪽 아래 모서리에 크게, 흐리게(12%) 깔고 절반 정도만 보이게 */}
      <span
        className="pointer-events-none absolute -right-14 -bottom-14 opacity-(--eff-o) lg:hidden [&_svg]:h-[180px] [&_svg]:w-[180px]"
        aria-hidden="true"
      >
        {/* 과정별 배경 그림(effImg)이 있으면 아이콘 대신 그림(예: 과학탐탐 실험 도구) */}
        {d.effImg ? (
          <img className="block h-auto w-[250px]" src={d.effImg.src} width={d.effImg.w} height={d.effImg.h} alt="" loading="lazy" />
        ) : (
          <CourseIcon id={ICON_ID[program]} color={d.accent} />
        )}
      </span>
      <div className="relative mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-4 px-5 lg:gap-7">
        {/* 배경 아이콘(데스크톱): 화면 끝이 아니라 본문 영역(1200px) 오른쪽 아래에. 아래쪽 일부는 띠 아래 경계에서 잘림 */}
        <span
          className="pointer-events-none absolute right-5 -bottom-[130px] hidden opacity-(--eff-o) lg:block [&_svg]:h-[240px] [&_svg]:w-[240px]"
          aria-hidden="true"
        >
          {d.effImg ? (
            <img className="block h-auto w-[360px]" src={d.effImg.src} width={d.effImg.w} height={d.effImg.h} alt="" loading="lazy" />
          ) : (
            <CourseIcon id={ICON_ID[program]} color={d.accent} />
          )}
        </span>
        <div className="text-center">
          <SectionLabel color={d.accent} bg="#FFFFFF">
            학습 효과
          </SectionLabel>
          <h2 className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold break-keep lg:text-[34px]" id="s-eff">
            {d.effTitle}
          </h2>
          <p className="m-0 text-[15px] leading-[1.6] break-keep text-[#333333] lg:text-[18px]">
            {/* 배열로 묶은 줄은 데스크톱에서 한 줄로(예: 똑똑 한국사) */}
            <DescLines lines={d.effDesc} />
          </p>
        </div>
        {d.effPics ? (
          // 효과 카드(그림 강조): 항목마다 교재 지면 그림을 크게, 누르면 모달로 크게 보기
          <EffectPicCards effects={d.effects} pics={d.effPics} accent={d.accent} strong={d.strong} />
        ) : (
        /* 효과 카드 3개: 알약 모양(양끝 둥근) 카드 + 왼쪽 동그라미 번호(01~03) + 오른쪽 설명. 한 줄에 하나씩 */
        <ol className="relative mx-auto my-0 flex w-full max-w-[900px] list-none flex-col gap-2.5 p-0 lg:gap-3.5">
          {d.effects.map((lines, i) => (
            <li key={lines[0]} className="flex items-center gap-3.5 rounded-full bg-white py-3 pr-6 pl-3 lg:gap-6 lg:py-3.5 lg:pr-10 lg:pl-3.5">
              <span
                className="flex h-[60px] w-[60px] flex-none items-center justify-center rounded-full text-[22px] font-extrabold text-white lg:h-[72px] lg:w-[72px] lg:text-[28px]"
                style={{ background: d.accent }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* 모바일: 두 줄 / 데스크톱: 한 줄로 이어서 */}
              <p className="m-0 text-[15px] leading-[1.55] font-bold break-keep text-[#1F1F1F] lg:text-[18px]">
                {lines.map((l, j) => (
                  <span key={l} className="block lg:inline">
                    {j > 0 && <span className="hidden lg:inline"> </span>}
                    {l}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
        )}
      </div>
    </section>
  );
}
