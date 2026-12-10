"use client";

import { useEffect, useRef, useState } from "react";

/**
 * SNS 공유 영역(프로그램 페이지 FAQ 아래): 카카오톡 · 페이스북 · URL 퍼가기
 *
 * - 카카오톡: 카카오 JavaScript SDK의 공유(Share.sendScrap)로 현재 페이지를 보냄.
 *   카카오 개발자 앱의 JavaScript 키(NEXT_PUBLIC_KAKAO_JS_KEY)와 사이트 도메인 등록이 필요함.
 *   키가 없으면 기기 공유 창(navigator.share — 모바일에서 카카오톡 선택 가능)을 열고,
 *   그것도 없으면 주소를 복사한 뒤 안내 문구를 보여 줌.
 * - 페이스북: 공유 창(sharer.php)을 새 창으로 엶(키 불필요)
 * - URL 퍼가기: 현재 페이지 주소를 클립보드에 복사
 */

const KAKAO_KEY = process.env.NEXT_PUBLIC_KAKAO_JS_KEY ?? "";
const KAKAO_SDK = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js";

type KakaoSdk = {
  isInitialized: () => boolean;
  init: (key: string) => void;
  Share: { sendScrap: (opt: { requestUrl: string }) => void };
};

declare global {
  interface Window {
    Kakao?: KakaoSdk;
  }
}

/** 카카오 SDK를 한 번만 불러와 초기화 */
let kakaoLoading: Promise<KakaoSdk> | null = null;
function loadKakao(): Promise<KakaoSdk> {
  if (kakaoLoading) return kakaoLoading;
  kakaoLoading = new Promise((resolve, reject) => {
    const ready = () => {
      const k = window.Kakao;
      if (!k) return reject(new Error("Kakao SDK 없음"));
      if (!k.isInitialized()) k.init(KAKAO_KEY);
      resolve(k);
    };
    if (window.Kakao) return ready();
    const s = document.createElement("script");
    s.src = KAKAO_SDK;
    s.async = true;
    s.onload = ready;
    s.onerror = () => {
      kakaoLoading = null;
      reject(new Error("Kakao SDK 로드 실패"));
    };
    document.head.appendChild(s);
  });
  return kakaoLoading;
}

/** 클립보드 복사(구형 브라우저는 임시 입력칸으로 대체) */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

// 버튼: 동그란 아이콘 + 아래 작은 이름. 마우스오버 시 아이콘이 살짝 위로
const BTN =
  "group flex cursor-pointer flex-col items-center gap-1.5 border-0 bg-transparent p-0 font-[family-name:inherit] text-[15px] font-semibold text-[#555555] lg:gap-2 lg:text-[15px]";
const CIRCLE =
  "flex h-12 w-12 items-center justify-center rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.08)] transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none lg:h-14 lg:w-14";

export default function ShareSection() {
  const [msg, setMsg] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // 안내 문구는 2.5초 뒤 사라짐
  const notify = (text: string) => {
    setMsg(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(""), 2500);
  };

  const copyUrl = async () => {
    const ok = await copyText(window.location.href);
    notify(ok ? "페이지 주소가 복사되었습니다." : "주소를 복사하지 못했습니다. 주소창에서 직접 복사해 주세요.");
  };

  const shareKakao = async () => {
    const url = window.location.href;
    if (KAKAO_KEY) {
      try {
        const k = await loadKakao();
        k.Share.sendScrap({ requestUrl: url });
        return;
      } catch {
        // SDK를 불러오지 못하면 아래 대체 방법으로
      }
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
      } catch {
        // 사용자가 공유 창을 닫은 경우 — 아무것도 하지 않음
      }
      return;
    }
    const ok = await copyText(url);
    notify(ok ? "주소를 복사했습니다. 카카오톡 대화창에 붙여 넣어 주세요." : "주소를 복사하지 못했습니다.");
  };

  const shareFacebook = () => {
    const u = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${u}`, "fbShare", "width=600,height=640,noopener");
  };

  return (
    // 연한 카드 띠: 왼쪽 안내 문구 · 오른쪽 공유 버튼 3개(모바일은 위아래로 쌓임)
    <section className="mx-auto my-0 box-border max-w-[1200px] px-5 pt-10 pb-12 lg:pt-14 lg:pb-20" aria-labelledby="share-title">
      <div className="flex flex-col items-center gap-5 rounded-[22px] border border-solid border-[#EEEEEE] bg-[#F7F7F8] px-5 py-6 text-center md:flex-row md:justify-between md:gap-6 md:px-8 md:py-7 md:text-left lg:rounded-[28px] lg:px-12 lg:py-9">
      <div className="flex flex-col gap-1 lg:gap-1.5">
        <h2 className="m-0 text-[18px] font-extrabold break-keep lg:text-[24px]" id="share-title">
          이 프로그램, 공유해 보세요
        </h2>
        {/* 복사 완료 등 알림: 있을 때만 제목 아래 주황 글자로(비어 있으면 숨김). 화면낭독기에도 읽힘 */}
        <p
          className="m-0 text-[15px] font-medium break-keep text-[#C2410C] empty:hidden lg:text-[16px]"
          role="status"
          aria-live="polite"
        >
          {msg}
        </p>
      </div>
      <ul className="m-0 flex flex-none list-none gap-6 p-0 lg:gap-8">
        <li>
          <button className={BTN} type="button" onClick={shareKakao}>
            {/* 카카오톡: 노란 원 + 말풍선 */}
            <span className={`${CIRCLE} bg-[#FEE500]`} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#191919">
                <path d="M12 3.5c-5.1 0-9.2 3.2-9.2 7.2 0 2.6 1.7 4.8 4.3 6.1l-.9 3.4c-.1.3.3.6.6.4l4-2.7c.4 0 .8.1 1.2.1 5.1 0 9.2-3.2 9.2-7.2S17.1 3.5 12 3.5z" />
              </svg>
            </span>
            카카오톡
          </button>
        </li>
        <li>
          <button className={BTN} type="button" onClick={shareFacebook}>
            {/* 페이스북: 파란 원 + f */}
            <span className={`${CIRCLE} bg-[#1877F2]`} aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z" />
              </svg>
            </span>
            페이스북
          </button>
        </li>
        <li>
          <button className={BTN} type="button" onClick={copyUrl}>
            {/* URL 퍼가기: 흰 원 + 링크 아이콘(회색 카드 위라 흰색) */}
            <span className={`${CIRCLE} bg-white`} aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#333333"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
                <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
              </svg>
            </span>
            URL 퍼가기
          </button>
        </li>
      </ul>
      </div>
    </section>
  );
}
