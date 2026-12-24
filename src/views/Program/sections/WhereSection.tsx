import Link from "next/link";
import TitleIcon from "./TitleIcon";
import CenterKindIcon, { CENTER_KIND_STYLE } from "@/components/common/CenterKindIcon";

export default function WhereSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-12 lg:gap-5 lg:pt-24"
      aria-labelledby="where-h"
    >
      <h2 className="m-0 flex items-center gap-2.5 text-[22px] font-extrabold lg:gap-3 lg:text-[30px]" id="where-h">
        <TitleIcon kind="where" />
        한우리 수업, 어디서 받을 수 있나요?
      </h2>
      <p className="m-0 text-[15px] leading-[1.7] text-[#333333]">
        가까운 지역의 한우리 센터를 통해 수업을 받을 수 있습니다. 아이의 성향이나 상황에 맞춰 자유롭게 수업
        유형을 선택할 수 있습니다.
      </p>
      {/* 데스크톱: 카드를 세로형으로 크게(아이콘 위, 글자 아래) */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:gap-5">
        <div className="flex items-center gap-3.5 rounded-[18px] border border-[#EEEEEE] bg-white p-4.5 lg:flex-col lg:items-start lg:justify-center lg:gap-4 lg:rounded-[24px] lg:px-7 lg:py-6">
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[14px] lg:h-16 lg:w-16 lg:rounded-[18px] lg:[&_svg]:h-8 lg:[&_svg]:w-8 bg-[#FFF6DA]">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#B45309"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M3 10.5 12 3l9 7.5V21H3z" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </span>
          <div>
            <strong className="text-[16px] lg:text-[21px]">방문 수업</strong>
            <p className="mx-0 mt-0.5 mb-0 text-[15px] text-[#333333] lg:mt-1.5 lg:text-[17px]">
              선생님이 회원의 가정으로 방문하여 수업
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-[18px] border border-[#EEEEEE] bg-white p-4.5 lg:flex-col lg:items-start lg:justify-center lg:gap-4 lg:rounded-[24px] lg:px-7 lg:py-6">
          <span
            className="flex h-11 w-11 flex-none items-center justify-center rounded-[14px] lg:h-16 lg:w-16 lg:rounded-[18px] lg:[&_svg]:h-8 lg:[&_svg]:w-8"
            style={{ background: CENTER_KIND_STYLE.room.bg }}
          >
            <CenterKindIcon kind="room" size={26} />
          </span>
          <div>
            <strong className="text-[16px] lg:text-[21px]">홈클럽 수업</strong>
            <p className="mx-0 mt-0.5 mb-0 text-[15px] text-[#333333] lg:mt-1.5 lg:text-[17px]">
              회원이 선생님의 가정으로 방문하여 수업
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-[18px] border border-[#EEEEEE] bg-white p-4.5 lg:flex-col lg:items-start lg:justify-center lg:gap-4 lg:rounded-[24px] lg:px-7 lg:py-6">
          <span
            className="flex h-11 w-11 flex-none items-center justify-center rounded-[14px] lg:h-16 lg:w-16 lg:rounded-[18px] lg:[&_svg]:h-8 lg:[&_svg]:w-8"
            style={{ background: CENTER_KIND_STYLE.branch.bg }}
          >
            <CenterKindIcon kind="branch" size={26} />
          </span>
          <div>
            <strong className="text-[16px] lg:text-[21px]">학원 수업</strong>
            <p className="mx-0 mt-0.5 mb-0 text-[15px] text-[#333333] lg:mt-1.5 lg:text-[17px]">회원이 학원으로 방문하여 수업</p>
          </div>
        </div>
      </div>
      {/* 버튼: 이 페이지 공통 모양(흰 바탕 + 주황 테두리 · 글자 + 오른쪽 화살표) */}
      <Link
        className="box-border flex h-13 items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-solid border-[#F26522] bg-white text-[15px] font-bold text-[#C2410C] no-underline transition-colors duration-200 hover:bg-[#FFF1E7] lg:w-[360px] lg:self-center"
        href="/centers"
      >
        센터 찾기
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </Link>
    </section>
  );
}
