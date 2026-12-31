import Link from "next/link";
import TitleIcon from "./TitleIcon";

export default function StartSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-12 lg:gap-5 lg:pt-24"
      aria-labelledby="start-h"
    >
      <h2 className="m-0 flex items-center gap-2.5 text-[22px] font-extrabold lg:gap-3 lg:text-[30px]" id="start-h">
        <TitleIcon kind="start" />
        한우리 수업, 어떻게 시작하나요?
      </h2>
      <p className="m-0 text-[15px] leading-[1.7] text-[#333333]">
        한우리 수업을 시작하고 싶다면 고민하지 말고 상담 받아 보세요. 한우리 선생님이 친절하게 상담해 드립니다.
      </p>
      <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0 md:gap-4">
        <li className="flex flex-col items-center gap-1.5 rounded-[16px] border border-[#EFEFEF] bg-white px-2 py-4 text-center">
          <img
            className="block h-20 w-20 object-contain lg:h-28 lg:w-28"
            src="https://cdn.hanuribook.com/img/icon/tel.png"
            width={1024}
            height={1024}
            alt=""
            loading="lazy"
          />
          <span className="block text-[15px] font-bold text-[#C2410C]">STEP 01</span>
          <strong className="text-[16px]">상담 신청</strong>
          
        </li>
        <li className="flex flex-col items-center gap-1.5 rounded-[16px] border border-[#EFEFEF] bg-white px-2 py-4 text-center">
          <img
            className="block h-20 w-20 object-contain lg:h-28 lg:w-28"
            src="https://cdn.hanuribook.com/img/icon/teacher.png"
            width={1024}
            height={1024}
            alt=""
            loading="lazy"
          />
          <span className="block text-[15px] font-bold text-[#C2410C]">STEP 02</span>
          <strong className="text-[16px]">선생님 배정</strong>
          
        </li>
        <li className="flex flex-col items-center gap-1.5 rounded-[16px] border border-[#EFEFEF] bg-white px-2 py-4 text-center">
          <img
            className="block h-20 w-20 object-contain lg:h-28 lg:w-28"
            src="https://cdn.hanuribook.com/img/icon/study.png"
            width={1024}
            height={1024}
            alt=""
            loading="lazy"
          />
          <span className="block text-[15px] font-bold text-[#C2410C]">STEP 03</span>
          <strong className="text-[16px]">수업 진행</strong>
          
        </li>
      </ol>
      <p className="m-0 rounded-[12px] bg-[#FFF7F1] p-3 text-center text-[15px] font-semibold text-[#C2410C]">
        ★ 한우리 수업은 독서력을 진단한 후 진행됩니다.
      </p>
      {/* 상담 신청 배너: 한우리선생님 페이지 마지막 배너와 같은 주황 그라데이션 카드 + 흰 글자, 오른쪽 흰 버튼
          모바일: 글 → 버튼 위아래(왼쪽 정렬) / 데스크톱: 글(왼쪽) · 버튼(오른쪽) 한 줄 */}
      <div className="relative mt-2 flex flex-col items-start gap-5 overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,#F68B3C_0%,#F26522_55%,#E8541E_100%)] px-6 py-8 text-white lg:mt-4 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-11">
        <span className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-white/10 lg:h-64 lg:w-64" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-20 left-[35%] h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
        <div className="relative flex flex-col gap-1.5 lg:gap-2">
          <p className="m-0 text-[15px] font-bold break-keep text-white/85 lg:text-[18px]">독서력 진단부터 선생님 배정까지, 상담은 무료입니다</p>
          {/* 배너 타이틀: 다른 페이지 주황 배너(h2)와 같은 학교안심 알림장 서체 */}
          <strong className="font-allimjang m-0 text-[23px] leading-[1.4] font-extrabold break-keep lg:text-[32px]">
            우리 아이에게 맞는 수업,
            <br className="lg:hidden" /> 지금 상담받아 보세요
          </strong>
        </div>
        <Link
          className="relative flex h-13 flex-none items-center justify-center gap-1.5 rounded-full bg-white px-7 text-[16px] font-extrabold text-[#C2410C] no-underline shadow-[0_6px_16px_rgba(0,0,0,0.12)] lg:h-14 lg:px-9 lg:text-[17px]"
          href="/consult"
        >
          상담 신청하기
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
