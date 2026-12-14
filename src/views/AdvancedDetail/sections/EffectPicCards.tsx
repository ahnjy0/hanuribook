"use client";

import { useEffect, useRef, useState } from "react";
import type { AdvancedCourse } from "../advancedData";

type Pic = NonNullable<AdvancedCourse["effPics"]>[number];

/**
 * 학습 효과 그림 카드(예: 과학탐탐) + 그림 크게 보기 모달
 * - 카드: 위 교재 지면 그림(크게) → 아래 번호 + 설명. 모바일 한 줄에 하나, 태블릿 2열, 데스크톱 3열
 * - 카드를 누르면 모달로 그림을 크게 보여 줌(기본 <dialog>: Esc 닫기 · 포커스 가두기는 브라우저가 처리)
 * - 바깥(어두운 배경) 클릭 · 닫기 버튼으로 닫힘, 열려 있는 동안 뒤 페이지 스크롤 잠금
 * - 모바일(768px 미만)은 모달로 봐도 그림이 크게 커지지 않아 크게 보기 기능 없음: 돋보기 숨김, 카드는 누를 수 없는 일반 카드
 */
export default function EffectPicCards({ effects, pics, accent, strong }: { effects: string[][]; pics: Pic[]; accent: string; strong: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [idx, setIdx] = useState<number | null>(null);
  const open = idx !== null;
  // 크게 보기 가능 여부: 화면 폭 768px 이상(태블릿 · 데스크톱)일 때만. 처음 그릴 때는 모바일 기준(false)
  const [canZoom, setCanZoom] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      setCanZoom(mq.matches);
      if (!mq.matches) setIdx(null); // 화면이 좁아지면 열린 모달 닫기
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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

  const cur = idx !== null ? pics[idx] : undefined;
  const no = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <>
      <ol className="relative mx-auto my-0 grid w-full list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {effects.map((lines, i) => {
          const pic = pics[i];
          const zoom = canZoom && !!pic;
          const cardCls =
            "group flex w-full flex-col overflow-hidden rounded-[24px] border-0 bg-white p-0 text-left font-[family-name:inherit] text-inherit shadow-[0_10px_24px_rgba(0,0,0,0.06)] lg:rounded-[28px]";
          const body = (
            <>
                {/* 그림: 둥근 모서리 + 연한 강조색 테두리, 위쪽(제목 부분)이 보이게 잘라 카드 폭 가득. 오른쪽 아래 돋보기(크게 보기) 표시 */}
                <span className="relative block p-3 pb-0 lg:p-4 lg:pb-0">
                  {pic && (
                    <img
                      className="block aspect-[16/10] h-auto w-full rounded-[16px] border border-solid object-cover object-top lg:rounded-[20px]"
                      style={{ borderColor: `${accent}33` }}
                      src={pic.src}
                      width={pic.w}
                      height={pic.h}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  {zoom && (
                  <span
                    className="absolute right-5 bottom-2 flex h-9 w-9 items-center justify-center rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.15)] transition-transform duration-300 group-hover:scale-110 lg:right-6 lg:bottom-2.5 lg:h-10 lg:w-10"
                    // 돋보기: 강조색 바탕 + 흰 아이콘(교체)
                    style={{ background: accent }}
                    aria-hidden="true"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round">
                      <circle cx="11" cy="11" r="6.5" />
                      <path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5" />
                    </svg>
                  </span>
                  )}
                </span>
                {/* 번호 + 설명: 큰 강조색 숫자(영문 'POINT' 작은 라벨 포함)와 짧은 강조선 → 아래 설명 */}
                <span className="flex flex-col gap-2 px-5 pt-5 pb-6 lg:gap-2.5 lg:px-7 lg:pt-6 lg:pb-8">
                  <span className="flex items-end gap-2" aria-hidden="true">
                    <span className="text-[34px] leading-none font-extrabold tracking-[-0.02em] lg:text-[40px]" style={{ color: accent }}>
                      {no(i)}
                    </span>
                    <span className="mb-1 text-[12px] font-bold tracking-[0.12em] lg:text-[13px]" style={{ color: strong }}>
                      POINT
                    </span>
                  </span>
                  <span className="block h-[3px] w-8 rounded-full" style={{ background: `${accent}66` }} aria-hidden="true" />
                  <span className="text-[16px] leading-[1.6] font-bold break-keep text-[#1F1F1F] lg:text-[17px]">{lines.join(" ")}</span>
                </span>
            </>
          );
          return (
            <li key={lines[0]} className="flex">
              {zoom ? (
                // 태블릿 · 데스크톱: 누르면 그림 크게 보기 모달
                <button
                  type="button"
                  className={`${cardCls} cursor-pointer transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,0,0,0.10)]`}
                  aria-haspopup="dialog"
                  aria-label={`${no(i)} ${lines.join(" ")} — 교재 그림 크게 보기`}
                  onClick={() => setIdx(i)}
                >
                  {body}
                </button>
              ) : (
                // 모바일: 누를 수 없는 일반 카드
                <div className={cardCls}>{body}</div>
              )}
            </li>
          );
        })}
      </ol>

      <dialog
        ref={ref}
        // 리셋(Preflight)이 없어 dialog 기본 테두리·여백을 직접 지움. 폭: 화면 좌우 16px 여백 안에서 최대 960px, 높이 화면의 90%까지
        className="m-auto box-border flex max-h-[90dvh] w-[calc(100%-32px)] max-w-[960px] flex-col overflow-hidden rounded-[20px] border-0 bg-white p-0 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop:bg-black/70 [&:not([open])]:hidden"
        aria-labelledby="eff-pic-title"
        onClose={() => setIdx(null)}
        onClick={(e) => {
          // 다이얼로그 바깥(배경) 클릭 → 닫기
          if (e.target === e.currentTarget) setIdx(null);
        }}
      >
        {/* 제목줄: 카드와 같은 스타일 — 큰 강조색 번호 + 'POINT' 라벨 + 짧은 강조선 → 아래 설명 */}
        <div className="flex flex-none items-start justify-between gap-3 border-0 border-b border-solid border-[#EFEFEF] py-4 pr-3 pl-5 lg:py-5 lg:pl-7">
          <h2 className="font-pretendard m-0 flex flex-col gap-2 break-keep" id="eff-pic-title">
            {idx !== null && (
              <>
                <span className="flex items-end gap-2" aria-hidden="true">
                  <span className="text-[30px] leading-none font-extrabold tracking-[-0.02em] lg:text-[36px]" style={{ color: accent }}>
                    {no(idx)}
                  </span>
                  <span className="mb-1 text-[12px] font-bold tracking-[0.12em] lg:text-[13px]" style={{ color: strong }}>
                    POINT
                  </span>
                </span>
                <span className="block h-[3px] w-8 rounded-full" style={{ background: `${accent}66` }} aria-hidden="true" />
                <span className="text-[16px] leading-[1.55] font-bold text-[#1F1F1F] lg:text-[18px]">{effects[idx].join(" ")}</span>
              </>
            )}
          </h2>
          <button
            type="button"
            className="flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent"
            aria-label="닫기"
            onClick={() => setIdx(null)}
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F1F1F" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        {/* 그림: 모달 폭에 맞춰 원본 비율 그대로, 화면보다 길면 이 영역 안에서 스크롤 */}
        <div className="box-border min-h-0 flex-auto overflow-y-auto overscroll-contain p-3 sm:p-5">
          {cur && (
            <img
              className="block h-auto w-full rounded-[12px]"
              src={cur.src}
              width={cur.w}
              height={cur.h}
              alt={idx !== null ? `${effects[idx].join(" ")} — 교재 지면` : ""}
            />
          )}
        </div>
      </dialog>
    </>
  );
}
