"use client";

import { useState, type ReactNode } from "react";
import PrivacyModal, { type PrivacyDoc } from "@/views/Consult/sections/PrivacyModal";

// 입력칸: 센터 개설 문의 · 수업상담 신청서와 같은 회색 바탕 칸
const INPUT =
  "box-border h-13 w-full min-w-0 rounded-[12px] border border-[#E4E4E4] bg-[#F7F7F8] px-4 py-0 font-[family-name:inherit] text-[16px] text-[#1F1F1F] placeholder:text-[#8A8A8A]";

const CONTENT_MAX = 1000;

/** 입력 항목: type 에 따라 입력칸 모양과 확인 규칙이 정해짐(tel = 01로 시작 10~11자리, email = 형식 확인, textarea = 긴 글) */
export type SupportField = {
  key: string;
  label: string;
  type: "text" | "tel" | "email" | "textarea" | "choice";
  placeholder?: string;
  autoComplete?: string;
  /** type "choice": 하나만 고르는 버튼들 */
  options?: string[];
};

/** 받침 유무에 따라 '을/를' */
const eulReul = (word: string) => {
  const c = word.charCodeAt(word.length - 1);
  return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0 ? "을" : "를";
};

/**
 * 고객센터 문의서(고객 문의 · 제휴 문의 공용): 센터모집 '센터 개설 문의'와 같은 디자인
 * 타일 아이콘 제목 → 흰 카드(fieldset, '• 묶음 제목 (모두 필수)') 안 입력 항목 → 회색 동의 상자(체크 + 자세히보기 모달)
 * → 파란 안내 상자 → 주황 큰 버튼
 * - 보내기를 누르면 위에서부터 첫 번째 빈 항목 · 형식 오류를 안내 문구로 알림
 * ※ 정적 사이트라 실제 접수(서버 전송)는 아직 없음 — 확인 후 완료 카드만 보여 줌
 */
export default function SupportForm({
  id,
  heading,
  groups,
  privacy,
  notice,
  submitLabel,
  doneTitle,
  doneText,
}: {
  id: string;
  heading: string;
  /** 입력 카드(fieldset)별 묶음 제목 + 항목 */
  groups: { legend: string; fields: SupportField[] }[];
  privacy: PrivacyDoc;
  notice: ReactNode;
  submitLabel: string;
  doneTitle: string;
  doneText: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [agree, setAgree] = useState(false);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);

  const set = (k: string, v: string) => setValues((p) => ({ ...p, [k]: v }));
  const fields = groups.flatMap((g) => g.fields);
  const multi = groups.length > 1;

  const submit = () => {
    for (const f of fields) {
      const v = (values[f.key] ?? "").trim();
      if (!v) return setMsg(`${f.label}${eulReul(f.label)} ${f.type === "choice" ? "선택해" : "입력해"} 주세요.`);
      if (f.type === "tel" && !/^01\d{8,9}$/.test(v)) return setMsg(`${f.label}${eulReul(f.label)} 정확히 입력해 주세요.`);
      if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return setMsg(`${f.label}${eulReul(f.label)} 정확히 입력해 주세요.`);
    }
    if (!agree) return setMsg("개인정보 수집 및 이용에 동의해 주세요.");
    setMsg("");
    setDone(true);
  };

  return (
    // 수업상담 신청서처럼 본문 너비 전체 사용, 별도 소제목 없이 바로 양식(소제목은 화면낭독기용으로만 남김)
    <section className="flex flex-col gap-4" aria-labelledby={`${id}-h`}>
      <h2 className="sr-only" id={`${id}-h`}>
        {heading}
      </h2>
      {done ? (
        // 등록 완료: 센터 개설 문의 완료 카드와 같은 모양(주황 체크 동그라미 + 제목 + 안내)
        <div className="flex flex-col items-center gap-3.5 rounded-[24px] border border-[#EEEEEE] bg-white px-6 py-9 text-center" role="status">
          <span className="flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#FFF1E7]" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F26522" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 5 5L20 7" />
            </svg>
          </span>
          <strong className="text-[22px] font-extrabold">{doneTitle}</strong>
          <p className="m-0 text-[15px] leading-[1.6] text-[#333333]">{doneText}</p>
        </div>
      ) : (
        <form className="flex flex-col gap-4" aria-label={heading} onSubmit={(e) => e.preventDefault()}>
          {/* 입력 카드가 둘 이상이면 수업상담 신청서처럼 데스크톱에서 카드 2개를 가로로(위쪽 맞춤) */}
          <div className={multi ? "flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5" : "contents"}>
          {groups.map((g) => (
          <fieldset key={g.legend} className="m-0 flex flex-col gap-3.5 rounded-[24px] border border-[#EEEEEE] bg-white px-5 py-5.5">
            <legend className="float-left flex w-full items-center gap-2 p-0 text-[20px] font-extrabold">
              <span className="h-2 w-2 rounded-[50%] bg-[#F26522]" aria-hidden="true" />
              {g.legend}
              <span className="text-[13px] font-semibold text-[#C2410C]">(모두 필수)</span>
            </legend>
            {/* 카드 하나일 때 데스크톱: 한 줄 입력칸은 2열로, 긴 글 입력칸은 두 열 전체. 카드가 둘이면 카드 안은 한 열 */}
            <div className={multi ? "flex flex-col gap-3.5" : "flex flex-col gap-3.5 lg:grid lg:grid-cols-2 lg:gap-x-5"}>
            {g.fields.map((f) => {
              const fid = `${id}-${f.key}`;
              const v = values[f.key] ?? "";
              return (
                f.type === "choice" ? (
                  // 하나만 고르는 항목: 라디오 카드
                  <div key={f.key} className="flex flex-col gap-1.5 lg:col-span-2">
                    <span className="text-[13px] font-semibold text-[#222222]" id={`${fid}-l`}>
                      {f.label}
                    </span>
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:gap-x-5" role="radiogroup" aria-labelledby={`${fid}-l`}>
                      {(f.options ?? []).map((o) => {
                        const on = v === o;
                        return (
                          // 라디오 카드: 수업상담 '상담 희망 시간'과 같은 모양(흰 칸 + 동그라미 라디오, 고르면 주황 테두리 · 옅은 주황 바탕)
                          <label
                            key={o}
                            className={`m-0 box-border flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[12px] border border-solid px-3.5 py-1.5 text-[14px] leading-[1.4] break-keep transition-colors duration-200 lg:text-[15px] ${
                              on ? "border-[#F26522] bg-[#FFF1E8] font-bold text-[#C2410C]" : "border-[#E4E4E4] bg-white text-[#1F1F1F]"
                            }`}
                          >
                            <input
                              className="m-0 h-5 w-5 flex-none accent-[#F26522]"
                              type="radio"
                              name={fid}
                              checked={on}
                              onChange={() => set(f.key, o)}
                            />
                            {o}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                <div key={f.key} className={`flex flex-col gap-1.5 ${f.type === "textarea" ? "lg:col-span-2" : ""}`}>
                  <label className="text-[13px] font-semibold text-[#222222]" htmlFor={fid}>
                    {f.label}
                  </label>
                  {f.type === "textarea" ? (
                    <>
                      <textarea
                        className="box-border w-full resize-y rounded-[12px] border border-[#E4E4E4] bg-[#F7F7F8] p-4 font-[family-name:inherit] text-[16px] text-[#1F1F1F] placeholder:text-[#8A8A8A]"
                        id={fid}
                        rows={6}
                        maxLength={CONTENT_MAX}
                        placeholder={f.placeholder}
                        value={v}
                        onChange={(e) => set(f.key, e.target.value)}
                      />
                      <span className="text-right text-[12px] text-[#777777]" aria-live="polite">
                        {v.length}/{CONTENT_MAX}
                      </span>
                    </>
                  ) : (
                    <input
                      className={INPUT}
                      id={fid}
                      type={f.type}
                      inputMode={f.type === "tel" ? "numeric" : undefined}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      value={v}
                      // 휴대전화번호: 숫자만 11자리까지
                      onChange={(e) => set(f.key, f.type === "tel" ? e.target.value.replace(/\D/g, "").slice(0, 11) : e.target.value)}
                    />
                  )}
                </div>
                )
              );
            })}
            </div>
          </fieldset>
          ))}
          </div>
          {/* 개인정보 동의: 센터 개설 문의와 같은 회색 상자 + '자세히보기'(모달 — 버튼은 label 밖이라 눌러도 체크가 바뀌지 않음) */}
          {/* 본문이 회색 바탕이라 동의 상자는 흰 바탕 + 옅은 테두리로 구분 */}
          <div className="flex items-center gap-3 rounded-[14px] border border-solid border-[#EEEEEE] bg-white p-4">
            <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
              <input className="mx-0 mt-0.25 mb-0 h-5.5 w-5.5 flex-none accent-[#F26522]" type="checkbox" checked={agree} onChange={() => setAgree((x) => !x)} />
              <span className="text-[14px] leading-[1.5] font-semibold">[필수] 개인정보 수집 및 이용에 동의합니다.</span>
            </label>
            <PrivacyModal id={`${id}-privacy`} doc={privacy} checked={agree} toggle={() => setAgree((x) => !x)} />
          </div>
          {/* 안내: 센터 개설 문의와 같은 파란 상자 */}
          <div className="m-0 flex items-center gap-2.5 rounded-[14px] bg-[#EAF2FF] px-4 py-3.5 text-[13px] leading-[1.5] break-keep text-[#2A4A80]">
            <svg className="flex-none" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#2F5AA8">
              <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" />
              <path d="m9 12 2 2 4-4" stroke="#FFFFFF" strokeWidth="2" fill="none" />
            </svg>
            <span>{notice}</span>
          </div>
          {msg && (
            <p className="m-0 text-center text-[13px] text-[#C2410C]" role="alert">
              {msg}
            </p>
          )}
          {/* 등록 버튼: 가운데 작은 버튼(최대 240px, 높이 52px) */}
          <button className="mx-auto mt-2 h-13 w-full max-w-[240px] cursor-pointer rounded-[14px] border-0 bg-[#F26522] font-[family-name:inherit] text-[16px] font-bold text-white" type="button" onClick={submit}>
            {submitLabel}
          </button>
        </form>
      )}
    </section>
  );
}
