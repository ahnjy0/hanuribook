"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 전체 커리큘럼 표(기존 이미지 curriculum_9.jpg 와 같은 내용을 HTML 로 구성)
 * 격자: 6열(단계 · 학년 · 정규 · 정규 심화 · 단기 특강 A · 단기 특강 B) × 17줄
 *  1 머리줄 / 2~4 유아(5~7세) / 5 화살표 / 6~11 초등(초1~초6) / 12 화살표 / 13~15 중등(중1~중3) / 16 사이 줄 / 17 고등
 * 과정 블록은 [시작 줄, 끝 줄+1] · [시작 열, 끝 열+1] 로 자리를 지정
 *
 * 디자인: 프로그램 로드맵 색을 참고한 단순한 모양
 *  - 머리줄: 구분별 진한 색 바탕 + 흰 글자(정규 주황노랑 · 정규 심화 주황 · 단기 특강 보라)
 *  - 열 바탕: 같은 계열의 아주 연한 색
 *  - 과정 블록: 흰 바탕 둥근 상자 + 진한 글자, 테두리는 연령 색(유아 분홍 · 초등 노랑 · 중고등 초록)
 */
// label 의 \n: 모바일(좁은 칸)에서만 줄바꿈 — 데스크톱은 wide(없으면 \n 을 띄어쓰기로 바꾼 이름)를 칸 폭에 맞춰 자연 줄바꿈
type Block = { r: [number, number]; c: [number, number]; label: string; wide?: string; sub?: string };

const GAP_ROWS = [5, 12, 16];
const LAST_ROW = 17;

/** 구분별 색(head: 머리줄 바탕, tint: 열 바탕) — 3열 정규 · 4열 정규 심화 · 5~6열 단기 특강 */
const GROUP = {
  regular: { head: "#F39800", tint: "#FFF6E6" },
  advanced: { head: "#E8541A", tint: "#FFF0E8" },
  special: { head: "#7B1F8C", tint: "#F6EEF8" },
};
const COL_TINT: Record<number, string> = { 1: "#FFFFFF", 2: "#FFFFFF", 3: GROUP.regular.tint, 4: GROUP.advanced.tint, 5: GROUP.special.tint, 6: GROUP.special.tint };

/** 과정 블록 테두리: 시작 줄로 연령을 판단(유아 2~4줄 분홍 · 초등 6~11줄 노랑 · 그 아래 중고등 초록) */
const borderOf = (row: number) => (row <= 5 ? "#F08CA8" : row <= 11 ? "#F5B400" : "#74B743");

// 단계(연령) 띠(1열) · 머리줄 '연령' 칸: 정규 심화 주황과 구분되는 짙은 갈색 바탕 + 흰 글자
const STAGE_BG = "#7A4A2E";
const STAGES: Block[] = [
  { r: [2, 5], c: [1, 2], label: "유아" },
  { r: [6, 12], c: [1, 2], label: "초등" },
  { r: [13, 16], c: [1, 2], label: "중등" },
  { r: [17, 18], c: [1, 2], label: "고등" },
];

// 학년(2열)
const GRADES: [number, string][] = [
  [2, "5세"], [3, "6세"], [4, "7세"],
  [6, "초1"], [7, "초2"], [8, "초3"], [9, "초4"], [10, "초5"], [11, "초6"],
  [13, "중1"], [14, "중2"], [15, "중3"],
  [17, "고"],
];

// 과정 블록(3~6열)
const BLOCKS: Block[] = [
  // 정규
  { r: [3, 4], c: [3, 4], label: "꿈꾸는 새싹 1" },
  { r: [4, 5], c: [3, 4], label: "꿈꾸는 새싹 2" },
  { r: [6, 7], c: [3, 4], sub: "생각하는 나무", label: "어휘리더 1" },
  { r: [7, 8], c: [3, 4], sub: "생각하는 나무", label: "어휘리더 2" },
  { r: [8, 9], c: [3, 4], sub: "생각하는 나무", label: "독서리더 1" },
  { r: [9, 10], c: [3, 4], sub: "생각하는 나무", label: "독서리더 2" },
  { r: [10, 11], c: [3, 4], sub: "생각하는 나무", label: "논리리더 1" },
  { r: [11, 12], c: [3, 4], sub: "생각하는 나무", label: "논리리더 2" },
  { r: [13, 14], c: [3, 4], label: "소크라테스 1" },
  { r: [14, 15], c: [3, 4], label: "소크라테스 2" },
  { r: [15, 16], c: [3, 4], label: "소크라테스 3" },
  { r: [17, 18], c: [3, 4], label: "소클고등문학" },
  // 정규 심화
  { r: [8, 9], c: [4, 5], label: "과학탐탐" },
  { r: [9, 10], c: [4, 5], sub: "통합사회1", label: "똑똑 한국사" },
  { r: [10, 11], c: [4, 5], sub: "통합사회2", label: "세계문화 · 지리" },
  { r: [11, 12], c: [4, 5], sub: "통합사회3", label: "세계사" },
  // 단기 특강
  { r: [2, 5], c: [5, 6], label: "참깨\n한글", wide: "참깨한글" },
  { r: [7, 10], c: [5, 6], label: "다다\n어휘", wide: "다다어휘" },
  { r: [10, 12], c: [5, 6], label: "한국사\n봄", wide: "한국사봄" },
  { r: [16, 17], c: [5, 6], label: "교과\n문학\n탐독" },
  { r: [9, 12], c: [6, 7], label: "똑독해" },
  { r: [12, 13], c: [6, 7], label: "갈래별\n주제별\n문학\n독해" },
  { r: [13, 16], c: [6, 7], label: "한국\n사람", wide: "한국사람" },
  { r: [16, 18], c: [6, 7], label: "소클\n고등\n통합\n사회", wide: "소클 고등 통합사회" },
];

const HEADS: { c: [number, number]; lines: string[]; bg: string }[] = [
  { c: [3, 4], lines: ["정규", "(단계별 1년)"], bg: GROUP.regular.head },
  { c: [4, 5], lines: ["정규 심화", "(단계별 1년)"], bg: GROUP.advanced.head },
  { c: [5, 7], lines: ["단기 특강", "(2~3개월)"], bg: GROUP.special.head },
];

const area = (r: [number, number], c: [number, number]) => ({ gridRow: `${r[0]} / ${r[1]}`, gridColumn: `${c[0]} / ${c[1]}` });

/** 아래 방향 화살표(굵은 선) */
function ArrowDown({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" width="22" height="26" viewBox="0 0 22 26" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 2v21M3 15l8 8 8-8" />
    </svg>
  );
}

function CurriculumChart() {
  const rows = Array.from({ length: LAST_ROW }, (_, i) => i + 1);
  return (
    <figure className="m-0">
      <figcaption className="sr-only">
        한우리 프로그램 전체 커리큘럼: 단계·학년별 정규, 정규 심화, 단기 특강 프로그램
      </figcaption>
      <div
        // 칸 사이 흰 1px 선(gap-px + 흰 배경). 모바일은 좁은 단계·학년 칸, 그 이상은 조금 넓게
        className="grid grid-cols-[30px_34px_minmax(0,2fr)_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] grid-rows-[auto] auto-rows-[minmax(42px,auto)] gap-px bg-white text-center sm:grid-cols-[44px_46px_minmax(0,2fr)_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] sm:auto-rows-[minmax(48px,auto)]"
      >
        {/* 바탕 칸: 열마다 구분 색을 아주 연하게(단계 · 학년 열은 흰색), 단계 사이 줄은 흰 줄 */}
        {rows.flatMap((r) =>
          GAP_ROWS.includes(r)
            ? [<div key={`g${r}`} className="bg-white" style={area([r, r + 1], [1, 7])} aria-hidden="true" />]
            : [1, 2, 3, 4, 5, 6].map((c) => (
                <div key={`b${r}-${c}`} style={{ ...area([r, r + 1], [c, c + 1]), background: COL_TINT[c] }} aria-hidden="true" />
              )),
        )}

        {/* 머리줄 왼쪽(단계 · 학년 열 위): '연령' — 단계 띠와 같은 주황 바탕 + 흰 글자 */}
        <div
          className="flex items-center justify-center px-0.5 text-[14px] font-extrabold text-white sm:text-[15px]"
          style={{ ...area([1, 2], [1, 3]), background: STAGE_BG }}
        >
          연령
        </div>

        {/* 머리줄: 구분별 진한 색 바탕 + 흰 글자 */}
        {HEADS.map((h) => (
          <div
            key={h.lines[0]}
            className="flex flex-col items-center justify-center px-0.5 py-2.5 text-[15px] leading-[1.35] break-keep text-white"
            style={{ ...area([1, 2], h.c), background: h.bg }}
          >
            {h.lines.map((l, i) => (
              <span key={l} className={i === 0 ? "font-extrabold" : "opacity-90"}>
                {l}
              </span>
            ))}
          </div>
        ))}

        {/* 단계 띠: 글자를 세로로 */}
        {STAGES.map((s) => (
          <div
            key={s.label}
            className="flex items-center justify-center text-[15px] font-extrabold tracking-[0.2em] text-white [writing-mode:vertical-rl] sm:text-[20px] lg:text-[20px]"
            style={{ ...area(s.r, s.c), background: STAGE_BG }}
          >
            {s.label}
          </div>
        ))}

        {/* 학년 */}
        {GRADES.map(([r, g]) => (
          <div
            key={g}
            className="flex items-center justify-center bg-[#FFF7F1] text-[15px] text-[#555555]"
            style={area([r, r + 1], [2, 3])}
          >
            {g}
          </div>
        ))}

        {/* 과정 블록: 흰 둥근 상자 + 연령 색 테두리 + 진한 글자 */}
        {BLOCKS.map((b) => (
          <div key={b.label} className="box-border flex p-[3px] sm:p-1" style={area(b.r, b.c)}>
            <div
              className="box-border flex w-full flex-col items-center justify-center rounded-[8px] border-[1.5px] border-solid bg-white px-0.5 py-1 leading-[1.25] break-keep text-[#333333]"
              style={{ borderColor: borderOf(b.r[0]) }}
            >
              {/* 작은 윗줄(교재 시리즈명) */}
              {b.sub && <span className="text-[13px] text-[#888888] sm:text-[14px]">{b.sub}</span>}
              <span className="text-[15px] font-bold">
                {/* 모바일: \n 마다 줄바꿈 / 데스크톱: 강제 줄바꿈 없이 한 덩어리(칸 폭에 맞춰 단어 단위로만 넘어감) */}
                <span className="lg:hidden">
                  {b.label.split("\n").map((l, i) => (
                    <span key={i} className="block">
                      {l}
                    </span>
                  ))}
                </span>
                <span className="hidden lg:inline">{b.wide ?? b.label.replace(/\n/g, " ")}</span>
              </span>
            </div>
          </div>
        ))}

        {/* 유아 → 초등 화살표: 정규 색 */}
        <div className="flex items-center justify-center" style={area([5, 6], [3, 4])} aria-hidden="true">
          <ArrowDown color={GROUP.regular.head} />
        </div>
        {/* 초등 → 중등 화살표: 정규(정규 색) 아래로 + 정규 심화(심화 색)에서 꺾여 정규 쪽으로 */}
        <div className="relative" style={area([12, 13], [3, 5])} aria-hidden="true">
          <span className="absolute top-1.5 left-[calc(25%-26px)]">
            <ArrowDown color={GROUP.regular.head} />
          </span>
          {/* 꺾인 선: 정규 심화 칸 가운데에서 아래로 → 왼쪽으로 → 화살표 */}
          <span className="absolute top-0 left-[75%] h-[14px] w-[3px] rounded-full" style={{ background: GROUP.advanced.head }} />
          <span className="absolute top-[11px] right-[25%] left-[calc(25%+15px)] h-[3px] rounded-full" style={{ background: GROUP.advanced.head }} />
          <span className="absolute top-[11px] left-[calc(25%+4px)]">
            <ArrowDown color={GROUP.advanced.head} />
          </span>
        </div>
      </div>
    </figure>
  );
}

/**
 * '프로그램 전체 보기' 버튼 + 전체 커리큘럼 표 모달
 * - 기본 <dialog>(showModal) 사용: Esc 닫기, 포커스 가두기, 뒤 화면 조작 막기를 브라우저가 처리
 * - 열려 있는 동안 페이지 스크롤 잠금, 표는 모달 안에서 세로 스크롤
 * - 바깥(어두운 배경) 클릭 시 닫힘
 */
export default function OverviewModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* 버튼: 이 페이지 공통 모양(흰 바탕 + 주황 테두리 · 글자 + 오른쪽 화살표) */}
      <button
        type="button"
        className="mt-1 box-border flex h-13 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-solid border-[#F26522] bg-white font-[family-name:inherit] text-[15px] font-bold text-[#C2410C] transition-colors duration-200 hover:bg-[#FFF1E7] lg:w-[360px]"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        프로그램 전체 보기
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
      <dialog
        ref={ref}
        // 리셋(Preflight)이 없어 dialog 기본 테두리·여백을 직접 지움
        // 크기: 높이는 화면의 90%까지, 폭은 화면 좌우 16px 여백 안에서 최대 860px(데스크톱에서 표가 넓게 보이도록)
        className="m-auto box-border flex max-h-[90dvh] w-[calc(100%-32px)] max-w-[860px] flex-col overflow-hidden rounded-[20px] border-0 bg-white p-0 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop:bg-black/60 [&:not([open])]:hidden"
        aria-labelledby="ov-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // 다이얼로그 바깥(배경) 클릭 → 닫기
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <div className="flex h-16 flex-none items-center justify-between border-0 border-b border-solid border-[#EFEFEF] px-5">
          <h2 className="m-0 text-[16px] font-extrabold whitespace-nowrap text-[#1F1F1F]" id="ov-title">
            프로그램 전체 보기
          </h2>
          <button
            type="button"
            className="-mr-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent"
            aria-label="닫기"
            onClick={() => setOpen(false)}
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F1F1F" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        {/* 커리큘럼 표: 모달 폭에 꽉 차게(안쪽 여백 모바일 12px · 그 이상 20px), 세로로 긴 표는 이 영역 안에서 스크롤.
            제목줄은 고정, 끝까지 스크롤해도 뒤 페이지로 스크롤이 넘어가지 않음(overscroll-contain) */}
        <div className="box-border min-h-0 flex-auto overflow-y-auto overscroll-contain p-3 sm:p-5">
          {/* 표 위 설명글 */}
          <p className="m-0 mb-3 px-1 text-[14px] leading-[1.6] break-keep text-[#444444] sm:mb-4 lg:text-[16px]">
            학년별 정규 프로그램과 역사, 문학, 심화 프로그램 등 한우리는 체계적인 교육 프로그램을 갖추고 있습니다.
          </p>
          <div className="overflow-hidden rounded-[8px]">
            <CurriculumChart />
          </div>
        </div>
      </dialog>
    </>
  );
}
