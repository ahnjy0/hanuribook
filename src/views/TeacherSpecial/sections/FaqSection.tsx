"use client";

import { useState } from "react";
import SectionLabel from "@/components/common/SectionLabel";
import { TEACHER_SPECIAL_FAQ_TABS as TABS } from "../teacherSpecialFaqs";

/**
 * 교사특별반 FAQ: 프로그램 FAQ(ProgramFaqSection)와 같은 회색 띠 · 제목 · 질문 카드
 * + 고객센터 FAQ와 같은 분류 탭(자격기준 · 교육 · 활동형태, 고른 탭은 주황 채움)
 */
export default function FaqSection() {
  const [tab, setTab] = useState(TABS[0].key);
  const cur = TABS.find((t) => t.key === tab) ?? TABS[0];

  return (
    <section className="mt-13 bg-[#F5F5F7] px-0 py-12 lg:mt-24 lg:py-20" aria-labelledby="ts-faq">
      <div className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 lg:gap-5">
        <div className="text-center">
          <SectionLabel color="#C2410C" bg="#FFF1E7">
            FAQ
          </SectionLabel>
          <h2 className="mx-0 my-1.5 text-[24px] font-extrabold lg:text-[34px]" id="ts-faq">
            자주 묻는 질문
          </h2>
        </div>
        <div className="mx-auto mt-1.5 flex w-full max-w-[900px] flex-col gap-4">
          {/* 분류 탭: 따로 떨어진 알약 버튼 3개(고른 탭은 주황 채움 · 나머지는 흰 바탕 + 연한 주황 테두리) */}
          <div className="mx-auto mb-2 flex flex-wrap justify-center gap-2 lg:mb-4 lg:gap-3" role="tablist" aria-label="질문 분류">
            {TABS.map((t) => {
              const on = t.key === tab;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`box-border flex h-11 cursor-pointer items-center justify-center rounded-full border border-solid px-5 py-0 font-[family-name:inherit] text-[15px] tracking-[-0.02em] whitespace-nowrap transition-colors duration-300 lg:h-12 lg:px-7 lg:text-[17px] ${
                    on
                      ? "border-[#E6450F] bg-[#E6450F] font-extrabold text-white shadow-[0_6px_20px_rgba(230,69,15,0.10)]"
                      : "border-[#F6DCC8] bg-white font-semibold text-[#9A3412]"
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
                <div className="flex gap-3 px-4.5 pt-0 pb-4.5 text-[15px] leading-[1.7] break-keep text-[#333333] lg:px-6 lg:pb-5.5 lg:text-[17px]">
                  <span className="flex-none font-extrabold text-[#8A8A8A]" aria-hidden="true">
                    A.
                  </span>
                  {/* 답변 안의 줄바꿈(\n)은 문단으로 나눠 보여 줌 */}
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    {f.a.split("\n").map((para) => (
                      <p key={para} className="m-0">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
