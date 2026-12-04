"use client";

import { useState } from "react";
import SupportShell from "./SupportShell";
import { FAQ_TABS } from "./faqData";

/**
 * 고객센터 > 자주 묻는 질문
 * 탭 3개(수업 · 프로그램 · 자녀교육, 고른 탭은 주황 채움) → 접이식 질문 목록(<details>)
 * 질문 목록은 프로그램 페이지 하단 FAQ(ProgramFaqSection)와 같은 모양: 흰 카드 + 'Q.' + '+' 아이콘(열리면 ×), 답변은 'A.'
 */
export default function Faq() {
  const [tab, setTab] = useState(FAQ_TABS[0].key);
  const cur = FAQ_TABS.find((t) => t.key === tab) ?? FAQ_TABS[0];

  return (
    <SupportShell gray sub="자주 묻는 질문" title="자주 묻는 질문" desc="수업 · 프로그램 · 자녀교육에 대해 자주 묻는 질문을 모았습니다.">
      {/* 데스크톱: 탭 · 질문 카드 모두 프로그램 FAQ 카드와 같은 너비(900px)로 가운데 */}
      <div className="mx-auto flex w-full max-w-[900px] flex-col gap-4">
        {/* 탭: 메인홈 '한우리 프로그램' 탭과 같은 흰 알약 틀 + 고른 탭은 주황 채움 */}
        <div
          // 메인홈 탭과 같은 너비(최대 520px, 가운데) · 아래 여백(카드까지 32px / 데스크톱 40px — 바깥 gap 16px 포함)
          className="mx-auto mb-4 box-border grid w-full max-w-[520px] grid-cols-3 lg:mb-6 gap-1 rounded-full bg-white p-1.5 shadow-[0_6px_20px_rgba(230,69,15,0.10)]"
          role="tablist"
          aria-label="질문 분류"
        >
          {FAQ_TABS.map((t) => {
            const on = t.key === tab;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={on}
                className={`flex h-13.5 cursor-pointer items-center justify-center rounded-full border-0 px-2.5 py-0 font-[family-name:inherit] text-[17px] tracking-[-0.02em] whitespace-nowrap transition-colors duration-300 ${
                  on ? "bg-[#E6450F] font-extrabold text-white" : "bg-transparent font-semibold text-[#9A3412]"
                }`}
                onClick={() => setTab(t.key)}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* 질문 목록: 탭을 바꾸면 key 가 바뀌어 모두 접힌 상태로 다시 그림 */}
        <div key={cur.key} className="flex flex-col gap-2.5" role="tabpanel" aria-label={`${cur.label} 질문`}>
          {cur.items.map((f) => (
            <details key={f.q} className="group rounded-[16px] border border-solid border-[#EEEEEE] bg-white">
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4.5 py-3.5 text-[15px] font-bold text-[#1F1F1F] lg:px-6 lg:text-[18px] [&::-webkit-details-marker]:hidden">
                <span className="flex-none font-extrabold text-[#C2410C]" aria-hidden="true">
                  Q.
                </span>
                <span className="min-w-0 flex-1 break-keep">{f.q}</span>
                {/* + 아이콘: 열리면 45도 돌아 × 모양 */}
                <svg
                  className="flex-none transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C2410C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="flex gap-3 px-4.5 pt-0 pb-4.5 text-[14px] leading-[1.7] break-keep text-[#333333] lg:px-6 lg:pb-5.5 lg:text-[17px]">
                <span className="flex-none font-extrabold text-[#8A8A8A]" aria-hidden="true">
                  A.
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  {f.a ? (
                    f.a.split("\n").map((para) => (
                      <p key={para} className="m-0">
                        {para}
                      </p>
                    ))
                  ) : (
                    <p className="m-0 text-[#8A8A8A]">답변을 준비하고 있습니다. 궁금한 점은 고객 문의로 남겨 주세요.</p>
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </SupportShell>
  );
}
