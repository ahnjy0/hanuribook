import type { ReactNode } from "react";
import { CARD } from "@/views/TeacherSpecial/sections/Title";
import OverviewModal from "./OverviewModal";
import TitleIcon from "./TitleIcon";

// desc: 강제 줄바꿈 없이 카드 폭에 맞춰 자연 줄바꿈(단어 단위) / icon: 흰 동그라미 안 주황 선 아이콘(24×24 그림)
type Feature = { title: string; desc: string; icon: ReactNode };

const FEATURES: Feature[] = [
  {
    title: "학년별 교과 연계",
    desc: "학년별 교과 주제를 이해하여 학습 역량을 향상시킬 수 있습니다.",
    // 교과서: 세운 책(왼쪽 책등 띠) + 표지 가운데 제목 칸
    icon: (
      <>
        <path d="M5 3h12.5A1.5 1.5 0 0 1 19 4.5v15a1.5 1.5 0 0 1-1.5 1.5H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        <path d="M7.5 3v18" />
        <rect x="10.5" y="7" width="5.5" height="4" rx="0.6" />
      </>
    ),
  },
  {
    title: "최신 평가 유형 반영",
    desc: "최신 서술형 및 수행평가 유형을 반영하여 빠르게 대비할 수 있습니다.",
    // 체크 표시가 있는 클립보드
    icon: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V3h6v1M9 13l2 2 4-4" />
      </>
    ),
  },
  {
    title: "매달 새로운 교재",
    desc: "매달 새롭게 개정되는 교재로 다양한 독서를 할 수 있습니다.",
    // 펼친 책
    icon: (
      <>
        <path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5zM12 6v13.5" />
      </>
    ),
  },
];

/**
 * 프로그램 특징(본문 첫 섹션): 다른 본문 섹션처럼 질문 제목 + 답변 글 형식.
 * 특징 카드 3개(연한 살구색 카드 + 흰 동그라미 안 주황 선 아이콘, 태블릿 이상 3열) + '프로그램 전체 보기' 버튼(모달)
 */
export default function PointsSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-12 lg:gap-5 lg:pt-24"
      aria-labelledby="points-h"
    >
      <h2 className="m-0 flex items-center gap-2.5 text-[22px] font-extrabold break-keep lg:gap-3 lg:text-[30px]" id="points-h">
        <TitleIcon kind="features" />
        한우리 프로그램, 무엇이 특별한가요?
      </h2>
      <p className="m-0 text-[15px] leading-[1.7] text-[#333333]">
        학년별 교과와 연계하고 최신 평가 유형을 반영한 교재로, 매달 새로운 책을 읽으며 독서·토론·논술 실력을 함께 키웁니다.
      </p>
      <ul className="m-0 grid w-full list-none grid-cols-1 gap-3 p-0 md:grid-cols-3 lg:gap-4">
        {FEATURES.map((f) => (
          <li key={f.title} className={`${CARD} box-border flex items-start gap-4 p-5 text-left lg:p-6`}>
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F26522" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                {f.icon}
              </svg>
            </span>
            <div className="flex flex-col gap-1.5">
              <strong className="text-[16px] font-extrabold break-keep text-[#1F1F1F] lg:text-[19px]">{f.title}</strong>
              <p className="m-0 text-[14px] leading-[1.65] break-keep text-[#444444] lg:text-[16px]">{f.desc}</p>
            </div>
          </li>
        ))}
      </ul>
      {/* 누르면 전체 커리큘럼 표를 모달로 보여 줌(데스크톱은 가운데 360px 버튼) */}
      <div className="flex flex-col lg:items-center">
        <OverviewModal />
      </div>
    </section>
  );
}