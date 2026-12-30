"use client";

import { useRef, useState } from "react";
import CharacterDeco from "./CharacterDeco";
import SectionLabel from "@/components/common/SectionLabel";

// 월 4차시 수업: 차시명 + 한 줄 설명 + 교재 지면 이미지 2장(각 600px 폭, h = 원본 높이)
const LESSONS = [
  {
    title: "그림책 하나",
    desc: "주제와 관련된 문학 그림책을 읽고 독해력과 창의적 사고를 기릅니다.",
    imgs: [
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_01.jpg", h: 524 },
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_05.jpg", h: 475 },
    ],
  },
  {
    title: "그림책 둘",
    desc: "주제와 관련된 정보 그림책을 읽고 배경지식을 확장합니다.",
    imgs: [
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_02.jpg", h: 499 },
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_06.jpg", h: 557 },
    ],
  },
  {
    title: "튼튼 고전 놀이터",
    desc: "우리나라와 세계의 옛이야기를 읽으며 교과 학습의 기초를 다집니다.",
    imgs: [
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_03.jpg", h: 549 },
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_07.jpg", h: 479 },
    ],
  },
  {
    title: "말과 글 놀이터",
    desc: "다양한 어휘를 주제별로 익혀 읽기, 쓰기의 기초를 다집니다.",
    imgs: [
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_04.jpg", h: 524 },
      { src: "https://cdn.hanuribook.com/img/cover/kinder_book_08.jpg", h: 474 },
    ],
  },
];
export default function ClassSection() {
  const [cur, setCur] = useState(0);
  const [page, setPage] = useState(0); // 모바일에서 보이는 교재 지면 번호
  const touchX = useRef(0);
  const l = LESSONS[cur];
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-13 lg:gap-5 lg:pt-24"
      aria-labelledby="k-class"
    >
      <div className="relative pt-16 text-center lg:py-6">
        <CharacterDeco n={2} side="left" />
        <SectionLabel>수업 내용</SectionLabel>
        <h2
          className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold lg:text-[34px]"
          id="k-class"
        >
          듣기와 표현, 놀이와 상상
        </h2>
        <p className="m-0 text-[15px] leading-[1.6] text-[#333333] lg:text-[18px]">
          그림책 깊이 읽기, 언어 활동, 인성 교육 활동, 듣기 활동,
          <br />
          주제 통합 활동을 체계적으로 진행합니다.
        </p>
      </div>
      {/* 차시 탭: 'N차시' 버튼 4개(한 줄). 선택한 차시의 제목·설명·교재 지면 2장을 아래 상세 박스에 표시.
          탭(위 모서리만 둥글게)과 상세 박스(아래 모서리만 둥글게)를 여백 없이 붙여 폴더 탭처럼 연결 */}
      <div className="mt-1.5 flex flex-col">
        <div className="grid grid-cols-4" role="tablist" aria-label="차시 선택">
          {LESSONS.map((x, i) => {
            const on = i === cur;
            return (
              <button
                key={x.title}
                type="button"
                id={`k-class-tab-${i}`}
                role="tab"
                style={i > 0 ? { marginLeft: -1.5 } : undefined}
                aria-selected={on}
                aria-controls="k-class-panel"
                onClick={() => {
                  setCur(i);
                  setPage(0);
                }}
                className={`box-border flex h-12 cursor-pointer items-center justify-center rounded-t-[14px] rounded-b-none border-[1.5px] border-b-0 border-solid px-2 font-[family-name:inherit] text-[16px] font-extrabold whitespace-nowrap lg:h-14 lg:rounded-t-[18px] lg:text-[19px] ${
                  on ? "border-[#D63F7C] bg-[#D63F7C] text-white" : "border-[#F3C3D7] bg-white text-[#D63F7C]"
                }`}
              >
                {i + 1}차시
              </button>
            );
          })}
        </div>
        <div
          id="k-class-panel"
          role="tabpanel"
          aria-labelledby={`k-class-tab-${cur}`}
          className="box-border flex flex-col gap-4 rounded-b-[18px] bg-[#FDEEF4] px-4 pt-5 pb-4 lg:gap-5 lg:rounded-b-[22px] lg:px-8 lg:pt-7 lg:pb-8"
        >
          {/* 상세 제목: 'N차시' 배지 + 차시명, 아래 수업 내용 */}
          <div className="flex flex-col gap-2 border-0 border-b border-solid border-[#F3C3D7] pb-3.5 lg:gap-2.5 lg:pb-5">
            <div className="flex items-center gap-2.5 lg:gap-3">
              <span className="inline-flex h-7 flex-none items-center rounded-full bg-[#D63F7C] px-3 text-[15px] font-extrabold whitespace-nowrap text-white lg:h-8 lg:px-3.5">
                {cur + 1}차시
              </span>
              <strong className="text-[18px] font-extrabold break-keep text-[#1F1F1F] lg:text-[21px]">{l.title}</strong>
            </div>
            <p className="m-0 text-[15px] leading-[1.65] break-keep text-[#333333] lg:text-[17px]">{l.desc}</p>
          </div>
          {/* 교재 지면 2장: 데스크톱은 2열로 모두 표시, 모바일은 한 장씩(밀어서 또는 아래 점으로 넘김) */}
          <div
            className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-5"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40)
                setPage((v) => Math.min(l.imgs.length - 1, Math.max(0, v + (dx < 0 ? 1 : -1))));
            }}
          >
            {l.imgs.map((im, k) => (
              <div key={im.src} className={k === page ? "flex" : "hidden md:flex"}>
                <img
                  className="block h-auto w-full self-start rounded-[12px] bg-white"
                  src={im.src}
                  width={600}
                  height={im.h}
                  alt={`${cur + 1}차시 ${l.title} 교재 지면 ${k + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 md:hidden" aria-label="교재 지면 넘기기">
            {l.imgs.map((im, k) => (
              <button
                key={im.src}
                type="button"
                aria-label={`교재 지면 ${k + 1}`}
                aria-current={k === page}
                onClick={() => setPage(k)}
                className="h-2.5 cursor-pointer rounded-full border-0 p-0 transition-all"
                style={{ width: k === page ? 22 : 10, background: k === page ? "#D63F7C" : "#F3C3D7" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
