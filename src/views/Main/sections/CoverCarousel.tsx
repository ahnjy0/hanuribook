"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SmartLink from "@/components/common/SmartLink";
import type { MainVals } from "../useMain";

type Prog = MainVals["progs"][number];

/**
 * 메인 '한우리 프로그램' 정규 · 심화 · 특강 탭: 교재 표지가 크게 보이는 카드 슬라이더
 * - 한 화면에 카드 2개, 4초마다 자동으로 넘어가고 좌우 버튼(또는 손가락으로 밀기)으로도 넘김
 * - 라이브러리 없이 가로 스크롤 + 스냅(scroll-snap)으로 구현 → 터치 스와이프는 브라우저 기본 동작
 */
export default function CoverCarousel({ progs, label }: { progs: Prog[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // 스크롤 위치에 따라 처음 / 끝 버튼 비활성
  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // 한 번에 카드 2개(보이는 폭 + 카드 사이 간격)만큼 이동
  const go = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (el.clientWidth + gap), behavior: "smooth" });
  }, []);

  /* 자동 넘김: 4초마다 다음 2개로, 마지막이면 처음으로 돌아감
     - 마우스를 올리거나 · 키보드로 카드에 들어가 있거나 · 손가락으로 만지는 동안은 멈춤
     - 버튼을 누르거나 직접 밀면 그때부터 다시 4초를 기다림
     - 다른 탭을 보고 있거나, '동작 줄이기' 설정 사용자에게는 자동으로 넘기지 않음 */
  const AUTO_MS = 4000;
  const pausedRef = useRef(false);
  const lastMoveRef = useRef(0);
  const touch = () => {
    lastMoveRef.current = Date.now();
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lastMoveRef.current = Date.now();
    const id = window.setInterval(() => {
      const el = trackRef.current;
      if (!el || pausedRef.current || document.hidden) return;
      if (Date.now() - lastMoveRef.current < AUTO_MS - 100) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else go(1);
      lastMoveRef.current = Date.now();
    }, 500);
    return () => window.clearInterval(id);
  }, [go]);

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
    touch();
  };

  const arrow = (dir: 1 | -1, disabled: boolean) => (
    <button
      type="button"
      className="absolute top-1/2 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-[#C2410C] shadow-[0_4px_14px_rgba(230,69,15,0.18)] transition-[opacity,background-color,color] duration-300 hover:bg-[#E6450F] hover:text-white disabled:cursor-default disabled:opacity-0 lg:size-12"
      style={dir < 0 ? { left: -8 } : { right: -8 }}
      onClick={() => {
        go(dir);
        touch();
      }}
      disabled={disabled}
      aria-label={dir < 0 ? "이전 프로그램" : "다음 프로그램"}
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d={dir < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
      </svg>
    </button>
  );

  return (
    <div
      className="reveal relative mx-auto max-w-[960px]"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      {arrow(-1, atStart)}
      <ul
        ref={trackRef}
        onScroll={update}
        className="m-0 flex snap-x snap-mandatory list-none gap-3 overflow-x-auto scroll-smooth p-0 [scrollbar-width:none] lg:gap-5 [&::-webkit-scrollbar]:hidden"
        aria-label={`${label} 프로그램`}
      >
        {progs.map((p) => (
          // 한 화면에 2개: (전체 폭 - 사이 간격) / 2
          <li key={p.title} className="box-border w-[calc((100%-12px)/2)] flex-none snap-start lg:w-[calc((100%-20px)/2)]">
            <SmartLink
              className="group box-border flex h-full flex-col items-center gap-3 rounded-[20px] bg-white px-3 pt-5 pb-4 text-center text-[#1F1F1F] no-underline ring-1 ring-[#F6E1D3] transition-[box-shadow] duration-300 hover:shadow-[0_8px_18px_rgba(0,0,0,0.10)] lg:gap-4 lg:rounded-[28px] lg:px-6 lg:pt-9 lg:pb-7"
              href={p.href}
            >
              {/* 교재 표지(카드의 주인공 — 크게): 첫 권이 맨 앞, 다음 권들은 뒤에 겹쳐 보임 */}
              {/* 회전 없이 겹침: 뒤 권일수록 오른쪽 · 위로 조금씩 비켜 쌓인 모양(--i: 몇 번째 권) */}
              <span className="flex items-end justify-center pt-4 transition-transform duration-300 group-hover:-translate-y-1 md:pt-5 lg:pt-7 lg:pr-6">
                {(p.covers ?? []).map((src, ci) => (
                  <img
                    key={src}
                    className={`block h-[150px] w-auto flex-none rounded-[6px] border border-solid border-[rgba(0,0,0,0.08)] [translate:0_calc(var(--i)*-8px)] md:h-[220px] md:[translate:0_calc(var(--i)*-10px)] lg:h-[300px] lg:[translate:0_calc(var(--i)*-14px)] ${
                      ci === 0 ? "" : "-ml-[101px] md:-ml-[135px] lg:-ml-[181px]"
                    }`}
                    style={{ zIndex: 10 - ci, ["--i" as string]: ci }}
                    src={src}
                    width={400}
                    height={533}
                    alt={ci === 0 ? `${p.title} 교재 표지` : ""}
                    loading="lazy"
                  />
                ))}
              </span>
              {/* 라벨 줄: 특강은 분야(단기특강 목록 카드처럼 진한 특강색으로 채운 알약 + 흰 굵은 글자 — 가장 눈에 띄게) → 연령,
                  정규 · 심화는 연령 라벨만 */}
              <span className="flex flex-wrap items-center justify-center gap-1.5">
                {p.field && (
                  <span
                    className="rounded-full px-3 py-0.5 text-[14px] leading-[1.5] font-extrabold lg:px-4 lg:py-1 lg:text-[16px]"
                    style={{ background: p.tone.badge?.bg ?? p.tone.ink, color: p.tone.badge?.fg ?? "#FFFFFF" }}
                  >
                    {p.field}
                  </span>
                )}
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[13px] leading-[1.4] font-bold lg:px-3 lg:text-[15px] ${p.field ? "lg:py-1" : ""}`}
                  style={{ background: p.tone.soft, color: p.tone.fg ?? p.tone.ink }}
                >
                  {p.age}
                </span>
              </span>
              {/* 프로그램 이름: 특강(분야가 있는 카드)은 화면에 보이지 않게 — 분야 · 연령만 표시. 화면 읽기 프로그램용으로는 남김 */}
              {p.field ? (
                <span className="sr-only">{p.title}</span>
              ) : (
                <span className="-mt-1 flex items-center gap-1 text-[17px] leading-[1.35] font-extrabold break-keep lg:text-[22px]">
                  {p.title}
                  <span className="text-[#C2410C] transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                    ›
                  </span>
                </span>
              )}
            </SmartLink>
          </li>
        ))}
      </ul>
      {arrow(1, atEnd)}
    </div>
  );
}
