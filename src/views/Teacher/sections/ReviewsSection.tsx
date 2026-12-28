"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Title, { Section } from "@/views/TeacherSpecial/sections/Title";

/** 실제 학부모 후기(\n 은 줄바꿈) */
const REVIEWS = [
  "한우리 선생님은 최고의 선생님이라 말하고 싶어요.\n수업은 물론이고, 아이들 하나 하나의 감정까지 세심히 살피는 분이시거든요.",
  "한우리 선생님을 만나고 아이가 책도 많이 읽고 학교 도서관에서 책을 빌려서 읽어볼 정도로 재미있어 해요!",
  "한우리 선생님 덕분에 글쓰기에 자신감이 생기고\n이제 스스로의 생각대로 주저없이 글을 써 내려가요 😊",
  "만화책만 읽던 아이가\n한우리 선생님을 만나고 긴 글 책도 읽어요~",
  "한우리 다니고부터 엄마, 아빠와도\n논리적으로 대화하는 아이가 되었어요.",
  "딸이 선생님이랑 있을 때면\n자꾸 수다쟁이가 되고 말하고 싶어진대요!",
  "아이가 한우리 선생님과 함께 독서를 시작하더니\n처음으로 상장을 받아왔어요.",
  "소심했던 아들이 한우리 선생님을 만나고\n반장까지 하게 됐어요!",
];

const N = REVIEWS.length;
const DELAY = 3500; // 자동 이동 간격(3.5초)
const SPEED = 500; // 이동 · 카드 변화 시간(0.5초)
// 목록을 세 벌 이어 붙여 끝없이 도는 것처럼 보이게: 가운데 벌에서 시작, 셋째 벌에 들어서면 이동 없이 가운데 벌 같은 자리로 되돌림
const SLIDES = [...REVIEWS, ...REVIEWS, ...REVIEWS];

/**
 * 실제 한우리 학부모님 후기: md.hanuribook.com 메인 '학부모님들의 생생한 이야기'와 같은 모션
 * - 가운데(활성) 카드: 흰 바탕 · 원래 크기 · 그림자, 후기 전체 표시
 * - 양옆 카드: 연한 바탕 · 82% 크기 · 1.5rem 아래, 후기 3줄까지
 * - 3.5초마다 한 칸씩 왼쪽으로(0.5초), 끝없이 반복. 손가락으로 밀어서 넘길 수도 있음
 * - 카드 높이는 가장 긴 후기에 맞춰 모두 같게
 * - '동작 줄이기' 설정이면 자동 이동 · 전환 효과 없음(밀어서 넘기기만)
 */
export default function ReviewsSection() {
  const [idx, setIdx] = useState(N); // 가운데 벌 첫 카드
  const [anim, setAnim] = useState(true); // false: 되돌림 순간(전환 효과 없이)
  const [slideW, setSlideW] = useState(288); // 슬라이드 폭: 모바일 18rem · 태블릿 이상 22rem
  const [cardH, setCardH] = useState<number | undefined>(undefined);
  const [measuring, setMeasuring] = useState(true);
  const [reduce, setReduce] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const startX = useRef<number | null>(null);

  // 화면 폭 · 동작 줄이기 설정
  useEffect(() => {
    const md = window.matchMedia("(min-width: 768px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setSlideW(md.matches ? 352 : 288);
      setReduce(rm.matches);
    };
    apply();
    md.addEventListener("change", apply);
    rm.addEventListener("change", apply);
    return () => {
      md.removeEventListener("change", apply);
      rm.removeEventListener("change", apply);
    };
  }, []);

  // 카드 높이 통일: 모든 후기를 다 펼친 상태에서 가장 긴 카드 높이를 재서 전부 그 높이로
  useLayoutEffect(() => {
    if (!measuring) return;
    const cards = listRef.current?.querySelectorAll<HTMLElement>("[data-card]");
    if (cards && cards.length) setCardH(Math.max(...Array.from(cards, (c) => c.offsetHeight)));
    setMeasuring(false);
  }, [measuring]);
  useEffect(() => {
    const re = () => {
      setCardH(undefined);
      setMeasuring(true);
    };
    window.addEventListener("resize", re);
    document.fonts?.ready.then(re);
    return () => window.removeEventListener("resize", re);
  }, [slideW]);

  const go = useCallback((d: number) => {
    setAnim(true);
    setIdx((i) => i + d);
  }, []);

  // 자동 이동(3.5초마다). 손으로 넘기면 타이머를 처음부터 다시 셈
  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => go(1), DELAY);
    return () => window.clearTimeout(t);
  }, [idx, reduce, go]);

  // 가운데 벌을 벗어나면(이동이 끝난 뒤) 전환 효과 없이 가운데 벌 같은 카드로 되돌림
  useEffect(() => {
    if (idx >= N && idx < 2 * N) return;
    const t = window.setTimeout(() => {
      setAnim(false);
      setIdx((i) => (i >= 2 * N ? i - N : i + N));
    }, reduce ? 0 : SPEED);
    return () => window.clearTimeout(t);
  }, [idx, reduce]);
  // 되돌린 다음 프레임에 전환 효과를 다시 켬
  useEffect(() => {
    if (anim) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)));
    return () => cancelAnimationFrame(r);
  }, [anim]);

  const dur = anim && !reduce ? SPEED : 0;
  const active = idx % N;

  return (
    <Section id="t-rev">
      <Title id="t-rev" icon="results">
        실제 한우리 학부모님 후기
      </Title>
      <div
        className="relative -mx-5 overflow-hidden py-4 lg:mx-0"
        aria-roledescription="carousel"
        aria-label="실제 한우리 학부모님 후기"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        style={{ touchAction: "pan-y" }}
      >
        <ul
          ref={listRef}
          className="m-0 flex list-none p-0"
          style={{
            // 활성 카드가 가운데 오도록 이동
            transform: `translateX(calc(50% - ${(idx + 0.5) * slideW}px))`,
            transition: `transform ${dur}ms ease`,
            width: "100%",
          }}
        >
          {SLIDES.map((text, i) => {
            const on = i === idx;
            const copy = i >= N && i < 2 * N; // 화면 읽기 프로그램에는 가운데 벌만
            return (
              <li
                key={i}
                className="box-border flex flex-none justify-center px-2"
                style={{ width: slideW }}
                aria-hidden={copy ? undefined : true}
                aria-current={copy && i % N === active ? true : undefined}
              >
                <div
                  data-card
                  className="box-border flex w-full flex-col gap-2 rounded-[18px] border border-solid px-5 py-5 lg:px-6 lg:py-6"
                  style={{
                    height: measuring ? undefined : cardH,
                    background: on ? "#FFFFFF" : "#FFF7F1",
                    borderColor: on ? "#F6DCC8" : "#FBE7DA",
                    boxShadow: on ? "2px 4px 10px rgba(0,0,0,0.12)" : "none",
                    transform: on ? "none" : "translateY(1.5rem) scale(0.82)",
                    transition: dur ? `transform ${dur}ms ease, background-color ${dur}ms ease, box-shadow ${dur}ms ease` : "none",
                  }}
                >
                  <span className="text-[30px] leading-none font-extrabold text-[#F26522]" aria-hidden="true">
                    “
                  </span>
                  {/* 양옆 카드는 3줄까지(말줄임), 가운데 카드 · 높이 재는 동안은 전체 */}
                  <p
                    className="m-0 text-[14px] leading-[1.7] break-keep whitespace-pre-line text-[#333333] lg:text-[16px]"
                    style={
                      on || measuring
                        ? undefined
                        : { display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }
                    }
                  >
                    {text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
