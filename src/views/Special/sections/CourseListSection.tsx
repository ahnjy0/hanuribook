import SmartLink from "@/components/common/SmartLink";
import type { SpecialVals } from "../useSpecial";

type Props = Pick<SpecialVals, "items">;

/**
 * 단기특강 카드: 초등심화 전체 페이지 과정 카드와 같은 디자인(아이콘 없음)
 * 위(연한 특강색 배경): 분야 라벨(맨 앞, 진한 특강색 알약) + 대상 라벨 + 특강명
 * 아래: 한 줄 설명 + 상세보기 버튼 / 마우스오버 시 살짝 위로 뜨며 그림자. 모바일 1열, 태블릿 이상 2열
 */
export default function CourseListSection({ items }: Props) {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-4 px-5 pt-5 pb-12 lg:gap-6 lg:pt-10 lg:pb-24"
      aria-label="특강 목록"
    >
      {/* 모바일 1열 · 태블릿 2열 · 데스크톱 3열 */}
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((c) => (
          <li key={c.id} className="flex">
            <article
              className="flex flex-auto flex-col overflow-hidden rounded-[22px] text-[#1F1F1F] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_8px_18px_rgba(0,0,0,0.10)] motion-reduce:transition-none lg:rounded-[28px]"
              // 테두리: 여섯 카드 모두 단기특강 공통 버튼색(상세보기 버튼과 같은 진한 베이지)으로 통일.
              // 투명도는 초등심화 전체 페이지 카드 테두리(강조색 약 25%)와 같게 — 끝의 40 = 25%
              style={{ border: "1.5px solid #8C6E4A40", background: c.tint }}
            >
              <div className="flex flex-col gap-2.5 px-5 pt-5 pb-4.5 lg:gap-3.5 lg:px-7 lg:pt-7 lg:pb-6">
                {/* 라벨: 대상(흰 알약 + 특강색 글자) */}
                <div className="flex flex-wrap items-center gap-1.5 lg:gap-2">
                  <span
                    className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[15px] leading-[1.5] font-bold lg:px-4.5 lg:py-2 lg:text-[16px]"
                    style={{ color: c.ink }}
                  >
                    {c.age}
                  </span>
                </div>
                {/* 제목: 분야 라벨(진한 특강색으로 채운 알약 + 흰 굵은 글자) → 특강명
                    데스크톱 3열이라 카드 폭이 좁아 제목은 26px(초등심화 2열 카드는 32px) */}
                <h2 className="m-0 flex items-center gap-2 font-pretendard text-[23px] leading-[1.25] font-extrabold tracking-[-0.03em] break-keep text-[#1F1F1F] lg:gap-2.5 lg:text-[26px]">
                  <span
                    // 분야 라벨: 모서리만 둥근 사각 박스(대상 라벨 알약과 구분)
                    className="inline-flex flex-none items-center rounded-[6px] px-2.5 py-1 text-[14px] leading-[1.5] font-extrabold tracking-normal lg:rounded-[8px] lg:px-3 lg:text-[15px]"
                    style={{ background: c.fieldBg ?? c.badge, color: c.fieldFg ?? c.badgeFg }}
                  >
                    {c.field}
                  </span>
                  <span className="min-w-0">{c.title}</span>
                </h2>
              </div>
              {/* 아래쪽: 한 줄 설명(왼쪽) + 상세보기 버튼(오른쪽). 좁은 화면에서 넘치면 버튼이 다음 줄 오른쪽으로.
                  데스크톱 3열은 카드가 좁아 설명을 한 줄 전체로, 버튼은 그 아래 오른쪽 */}
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 px-5 pt-1 pb-5 lg:px-7 lg:pb-7">
                <p className="m-0 flex min-w-0 basis-full flex-col text-[16px] leading-[1.55] break-keep text-[#222222] lg:basis-full lg:text-[18px]">
                  {c.desc}
                </p>
                {/* 상세 페이지로 이동(데이터 href — 상세 페이지가 생기기 전까지는 자리표시 "#").
                    버튼 색은 카드마다 다르지 않게 진한 베이지(마우스오버 시 더 진하게)로 통일, 버튼명은 '상세보기'로 통일(화면 읽기 프로그램에는 '분야명 상세보기') */}
                <SmartLink
                  className="ml-auto inline-flex h-10 flex-none items-center justify-center gap-1 rounded-full bg-[#8C6E4A] px-5 text-[15px] font-bold text-white no-underline transition-colors duration-300 hover:bg-[#6E5436] lg:h-11 lg:px-6 lg:text-[15px]"
                  href={c.href}
                  aria-label={`${c.field} 상세보기`}
                >
                  상세보기 ›
                </SmartLink>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
