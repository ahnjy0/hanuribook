import type { ReactNode } from "react";

/**
 * 회사소개 히어로: 한우리선생님 히어로와 같은 모양
 * 연한 살구색 배경 + 아래 둥근 모서리. 모바일: 글 → 오른쪽 내용(aside) 위아래 / 데스크톱: 글(왼쪽) · aside(오른쪽) 1:1
 * aside 가 없으면 글만(교육 철학 · 연혁 준비 중 페이지)
 */
export default function TitleSection({
  id,
  title,
  desc,
  aside,
  bg,
}: {
  id: string;
  title: ReactNode;
  desc?: ReactNode;
  aside?: ReactNode;
  /** 배경 사진(있을 때): 사진을 히어로 전체에 깔고 글은 흰색으로. 사진이 밝은 곳(노을)에서도 글이 읽히게 옅은 검정막(35%)만 덮음 */
  bg?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden rounded-t-none rounded-b-[32px] px-0 ${bg ? "bg-[#1E3A70] pt-14 pb-52 md:pb-60 lg:pt-24 lg:pb-28 2xl:pt-28 2xl:pb-36" : "bg-[#FFEDE0] pt-9 pb-10 lg:pt-14 lg:pb-16"}`}
      aria-labelledby={id}
    >
      {bg && (
        <>
          {/* 사진 위치: 위쪽(하늘)을 보여 줘 글 뒤로 건물 간판('한우리' 글자 · 로고)이 겹치지 않게
              - 태블릿: 모바일과 같은 방식(글 아래 빈 공간을 조금 더) — 사진 130% · 왼쪽 · 세로 38% 지점
              - 데스크톱: 사진을 화면 폭의 125%로 깔고 왼쪽 · 위에서 49% 지점 → 회사 로고(말풍선 + '한우리' 글자) 전체가
                글 오른쪽(가운데 높이)에 보이고, 글 뒤는 하늘(설명글은 로고에 닿지 않게 폭을 줄여 두 줄로)
              - 넓은 화면(1536px~): 사진이 너무 커져 로고 위가 잘리지 않게 115% · 50% 지점, 히어로 높이도 조금 늘림
              - 모바일: 글 아래에 빈 공간(아래 여백)을 두고, 사진을 화면 폭의 200%로 깔아 회사 로고(말풍선 + '한우리')가
                그 공간 오른쪽에 들어오게(가로 23% · 세로 32% 지점) — 글 뒤는 하늘
              모션: 페이지가 열리면 10초 동안 천천히 확대(1 → 1.1배, globals.css heroZoom). 확대 기준점을 로고 쪽에 둬서
              로고가 화면 밖으로 밀려나지 않게(모바일 · 태블릿: 오른쪽 아래, 데스크톱: 오른쪽 가운데). 동작 줄이기 설정 시 없음 */}
          <div
            className="pointer-events-none absolute inset-0 origin-[65%_75%] animate-hero-zoom bg-[length:200%_auto] bg-[23%_32%] bg-no-repeat motion-reduce:animate-none lg:origin-[62%_50%] md:bg-[length:130%_auto] md:bg-[0%_38%] lg:bg-[length:125%_auto] lg:bg-[left_49%] 2xl:bg-[length:115%_auto] 2xl:bg-[left_50%]"
            style={{ backgroundImage: `url(${bg})` }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 bg-[rgba(0,0,0,0.3)]" aria-hidden="true" />
        </>
      )}
      <div
        className={`relative mx-auto my-0 box-border grid max-w-[1200px] grid-cols-1 items-center gap-6 px-5 lg:gap-10 ${aside ? "lg:grid-cols-2" : ""}`}
      >
        <div className="flex flex-col items-start gap-3 text-left lg:gap-4">
          {/* 배경 사진 위(bg)는 흰 글자 + 밝은 주황 강조, 살구색 바탕은 진한 글자 */}
          <h1
            className={`m-0 text-[26px] leading-[1.35] font-extrabold break-keep lg:text-[38px] ${bg ? "text-white [&_span]:text-[#FFB27A]" : "text-[#1F1F1F]"}`}
            id={id}
          >
            {title}
          </h1>
          {desc && (
            <p className={`m-0 text-[14px] leading-[1.8] break-keep lg:text-[17px] ${bg ? "text-[#F2F2F2] lg:max-w-[520px]" : "text-[#333333]"}`}>{desc}</p>
          )}
        </div>
        {aside}
      </div>
    </section>
  );
}
