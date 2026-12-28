import { Fragment } from "react";
import { inkOf, onAccentOf, type SpecialProgram } from "../specialData";

/**
 * 단기특강 상세 히어로(가운데 정렬): 대상 태그 → 상단 문구 → 제목(+ 작은 문구) → 핵심 문구 → 뱃지 → 수업 정보 박스
 * 배경: 단기특강 공통 베이지(theme.soft — heroColor 가 있으면 그 색) + 교재 표지 배경 패턴(heroBg), 아래 좌우 모서리 둥글게(다른 상세 히어로와 같은 모양)
 */
export default function HeroSection({ p }: { p: SpecialProgram }) {
  const t = p.theme;
  return (
    <section
      className="relative overflow-hidden rounded-t-none rounded-b-[32px] px-0 pt-14 pb-10 lg:pt-24 lg:pb-20"
      style={{ background: p.heroColor ?? t.soft }}
      aria-labelledby="sp-h"
    >
      {/* 배경 패턴(heroBg, 있을 때): 연한 바탕 위에 확대한 이미지를 옅게 깔기 — 장식이라 화면 읽기 프로그램에서 숨김 */}
      {p.heroBg &&
        (p.heroBg.rotate ? (
          // 회전 배경: 히어로보다 훨씬 큰 판을 가운데 두고 회전 → 모서리까지 빈틈없이 덮음
          // 판 안에는 같은 띠(가로 반복, 높이 band — 이미지 위쪽 글자 부분은 잘라 냄)를 여러 줄 쌓음
          // 불투명도: 모바일 opacity, 데스크톱 opacityLg(없으면 같은 값)
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden opacity-(--bg-o) lg:opacity-(--bg-o-lg)"
            style={{ ["--bg-o" as string]: p.heroBg.opacity, ["--bg-o-lg" as string]: p.heroBg.opacityLg ?? p.heroBg.opacity }}
            aria-hidden="true"
          >
            <div
              className="absolute top-1/2 left-1/2 flex w-[3000px] flex-col"
              style={{ transform: `translate(-50%, -50%) rotate(${p.heroBg.rotate}deg)` }}
            >
              {Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  className="w-full flex-none"
                  style={{
                    height: p.heroBg!.band ?? 600,
                    backgroundImage: `url(${p.heroBg!.src})`,
                    backgroundSize: p.heroBg!.size,
                    backgroundPosition: p.heroBg!.position,
                    backgroundRepeat: p.heroBg!.repeat ?? "no-repeat",
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className="pointer-events-none absolute inset-0 opacity-(--bg-o) lg:opacity-(--bg-o-lg)"
            style={{
              backgroundImage: `url(${p.heroBg.src})`,
              backgroundSize: p.heroBg.size,
              backgroundPosition: p.heroBg.position,
              backgroundRepeat: p.heroBg.repeat ?? "no-repeat",
              ["--bg-o" as string]: p.heroBg.opacity,
              ["--bg-o-lg" as string]: p.heroBg.opacityLg ?? p.heroBg.opacity,
            }}
            aria-hidden="true"
          />
        ))}
      <div className="relative mx-auto my-0 box-border flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center lg:gap-5">
        {p.eyebrow && <p className="m-0 text-[15px] leading-[1.5] font-bold break-keep text-[#333333] lg:text-[19px]">{p.eyebrow}</p>}
        {/* 제목: 로고 이미지가 있으면 로고(대체 글 = 과정명), 없으면 글자(52/88px — 예: 역사 특강 · 문학 특강). 모션: 통통 튀듯 나타남(pop-in) */}
        <h1
          className="m-0 animate-pop-in text-[52px] leading-[1.15] font-extrabold tracking-[-0.02em] break-keep motion-reduce:animate-none lg:text-[88px]"
          style={{ color: t.dark }}
          id="sp-h"
        >
          {p.logo ? (
            <img
              className={`mx-auto block w-auto max-w-full ${p.logoCls ?? "h-[120px] lg:h-44"}`}
              src={p.logo.src}
              width={p.logo.w}
              height={p.logo.h}
              alt={p.title}
            />
          ) : (
            p.title
          )}
        </h1>
        {/* 설명글(로고 바로 아래): 보조 문구(titleSub, 있으면) + 핵심 문구
            핵심 문구: 크고 굵은 글자, 전체를 페이지 주요 색(강조 글자색)으로(밑줄 · 형광펜 없음)
            줄바꿈: 핵심 문구 안 \n 위치에서 모바일만 줄바꿈(데스크톱은 한 줄, 띄어쓰기로)
            라운드 박스: 흰 바탕 + 강조색 옅은 테두리(2px) — 모바일 두 줄일 때도 둥근 모서리(50px) */}
        <p
          className="mx-0 -mt-1 mb-2 box-border flex flex-col items-center gap-1 border-2 border-solid bg-white px-5 py-2.5 break-keep lg:gap-1.5 lg:px-8 lg:py-3"
          style={{ borderRadius: 50, borderColor: `${inkOf(t)}40` }}
        >
          {p.titleSub && <span className="text-[14px] leading-[1.4] font-semibold text-[#4A4A4A] lg:text-[16px]">{p.titleSub}</span>}
          <span className="text-[16px] leading-[1.4] font-bold tracking-[-0.03em] lg:text-[22px]" style={{ color: inkOf(t) }}>
            {p.slogan.split("\n").map((line, li) => (
              <Fragment key={li}>
                {li > 0 && (
                  <>
                    {" "}
                    <br className="lg:hidden" />
                  </>
                )}
                {p.sloganEm && line.includes(p.sloganEm) ? (
                  <>
                    {line.split(p.sloganEm)[0]}
                    <span
                      className="whitespace-nowrap"
                      style={{ color: inkOf(t) }}
                    >
                      {p.sloganEm}
                    </span>
                    {line.split(p.sloganEm).slice(1).join(p.sloganEm)}
                  </>
                ) : (
                  line
                )}
              </Fragment>
            ))}
          </span>
        </p>
        {/* 교재 나열(heroBooks, 예: 참깨한글 3권): 로고 아래. 눕힌(평면) 표지를 부채꼴로 펼쳐 겹침
            — 가운데 권이 맨 앞 · 똑바로, 양옆 권은 아래 가운데를 축으로 바깥쪽으로 기울고(±10도) 조금 낮게 → 위로 둥근 굴곡
            그림자: 바닥 그림자 없이, 가운데 권 양옆(겹친 부분)에만 옅게
            모션: 오른쪽에서 미끄러지며 나타남(1초) — 0.5초 간격으로 차례로. 동작 줄이기 설정 시 없음 */}
        {p.heroBooks && (
          // 표지 3권 이상: 양옆 권이 기울어 화면 끝에 닿지 않도록 모바일 폭을 90%로(좌우 여백 확보)
          <div className={`mx-auto my-1 ${p.heroBooks.length >= 3 ? "w-[90%]" : "w-full"} max-w-[480px] lg:my-2 lg:max-w-[620px]`}>
            <div className="relative pt-[64%]">
              {p.heroBooks.map((b, i) => {
                const n = p.heroBooks!.length;
                const mid = (n - 1) / 2;
                const off = i - mid; // 가운데에서 몇 권 떨어졌는지(3권: -1, 0, 1 / 2권: -0.5, 0.5)
                // 맨 앞 권: 가운데 권(홀수) · 짝수면 가운데 두 권 중 왼쪽 권
                const front = i === Math.floor(mid);
                return (
                  <img
                    key={b.src}
                    className={`absolute box-border block aspect-[448/602] h-auto w-[40%] origin-bottom animate-book-in rounded-[4px] border border-solid border-[rgba(0,0,0,0.1)] object-cover motion-reduce:animate-none ${
                      front ? "shadow-[-8px_0_12px_-6px_rgba(0,0,0,0.18),8px_0_12px_-6px_rgba(0,0,0,0.18)]" : ""
                    }`}
                    style={{
                      left: `${30 + off * 27}%`,
                      top: `${Math.abs(off) * 7}%`,
                      rotate: `${off * 10}deg`,
                      zIndex: n * 2 - Math.abs(off) * 4 - (off > 0 ? 1 : 0), // 가운데일수록 앞, 같은 거리면 왼쪽 권이 앞
                      animationDelay: `${500 + i * 500}ms`,
                    }}
                    src={b.src}
                    width={b.w}
                    height={b.h}
                    alt={`${p.title} ${i + 1}권 교재 표지`}
                  />
                );
              })}
            </div>
          </div>
        )}
        {p.badges && (
          <ul className="m-0 mt-1 flex list-none flex-wrap justify-center gap-1.5 p-0 lg:gap-2">
            {p.badges.map((b) => (
              <li
                key={b}
                className="rounded-full border-[1.5px] border-solid bg-white px-3 py-1 text-[15px] font-bold lg:px-4 lg:py-1.5 lg:text-[15px]"
                style={{ borderColor: t.accent, color: inkOf(t) }}
              >
                ★ {b}
              </li>
            ))}
          </ul>
        )}
        {/* 수업 정보가 2개 이하(예: 참깨한글 대상 · 학습 기간): 가로로 나란한 흰 타일
            타일마다 강조색 동그라미 아이콘(대상: 사람 / 기간: 달력) + 작은 라벨 + 큰 굵은 값 */}
        {p.heroCards ? (
          // 과정 카드(어휘리더 히어로의 교재 카드와 같은 모양): 2열, 페이지가 열릴 때 차례로 떠오름
          // 카드 = 흰 카드 안 연한 과정색 영역(표지) → 과정명 → 수업 정보 줄. 카드를 누르면 같은 페이지 안 과정 소개로 이동
          // 두 칸 폭 고정(minmax(0,1fr)): 긴 교재 구성 글이 칸을 넓혀 화면 밖으로 넘치지 않게
          <div className="mt-2 grid w-full max-w-[720px] grid-cols-[repeat(2,minmax(0,1fr))] gap-3 lg:mt-3 lg:gap-5">
            {p.heroCards.map((c, i) => (
              <div
                key={c.name}
                className="flex animate-card-rise motion-reduce:animate-none"
                style={{ animationDelay: `${300 + i * 150}ms`, animationFillMode: "both" }}
              >
                <a
                  className="flex w-full flex-col rounded-[24px] bg-white p-2.5 text-inherit no-underline shadow-[0_8px_20px_rgba(0,0,0,0.06)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(0,0,0,0.10)] lg:rounded-[28px] lg:p-3.5"
                  href={c.href ?? "#"}
                  aria-label={`${c.name} 자세히 보기`}
                >
                  {/* 표지 진열 영역(연한 과정색): 표지 이미지(어휘리더와 같은 크기), 없으면 과정명 글자 */}
                  <div
                    className="flex min-h-[88px] items-center justify-center rounded-[18px] px-3 py-4 lg:min-h-[150px] lg:rounded-[22px] lg:px-6 lg:py-7"
                    style={{ background: c.soft }}
                  >
                    {c.cover ? (
                      <img
                        className="block h-28 w-auto max-w-full rounded-[3px] outline outline-1 -outline-offset-1 outline-black/10 sm:h-48 lg:h-64"
                        src={c.cover.src}
                        width={c.cover.w}
                        height={c.cover.h}
                        alt={`${c.name} 교재 표지`}
                        loading="lazy"
                      />
                    ) : (
                      <strong className="text-[20px] leading-[1.25] font-extrabold tracking-[-0.03em] break-keep lg:text-[34px]" style={{ color: c.color }}>
                        {c.name}
                      </strong>
                    )}
                  </div>
                  {/* 과정명(표지가 있을 때 표지 아래) */}
                  {c.cover && (
                    <strong className="mt-4 text-[17px] font-extrabold break-keep lg:mt-5 lg:text-[22px]" style={{ color: c.color }}>
                      {c.name}
                    </strong>
                  )}
                  <dl className="m-0 flex flex-col gap-1.5 px-1 pt-3 pb-3 lg:gap-2 lg:px-3 lg:pt-4 lg:pb-4">
                    {c.info.map(([k, v]) => (
                      // 긴 값(교재 구성 등)은 데스크톱에서도 라벨 아래 줄에(라벨이 세로로 꺾이지 않게)
                      <div key={k} className={`flex flex-col items-center gap-0.5 ${v.length > 14 ? "" : "lg:flex-row lg:justify-center lg:gap-2"}`}>
                        <dt className="flex-none text-[15px] font-bold whitespace-nowrap lg:text-[15px]" style={{ color: c.color }}>
                          {k}
                        </dt>
                        <dd
                          className={`m-0 max-w-full text-center font-extrabold break-keep [overflow-wrap:anywhere] text-[#1F1F1F] ${
                            v.length > 14 ? "text-[15px] leading-[1.5] lg:text-[16px]" : "text-[15px] lg:text-[18px]"
                          }`}
                        >
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </a>
              </div>
            ))}
          </div>
        ) : p.info.length <= 2 ? (
          <dl className="mx-0 mt-3 mb-0 box-border grid w-full max-w-[520px] grid-cols-2 gap-2 lg:mt-5 lg:gap-4">
            {p.info.map(([k, v]) => (
              <div
                key={k}
                // 모바일 · 데스크톱 같은 모양: 아이콘 왼쪽 · 글 오른쪽
                // 좁은 모바일은 여백 · 아이콘 · 글자를 줄여 내용이 한 줄에 들어가게
                className="box-border flex items-center gap-2 rounded-[18px] bg-white px-2.5 py-3.5 text-left shadow-[0_6px_16px_rgba(0,0,0,0.05)] sm:gap-3 sm:px-4 lg:gap-4 lg:rounded-[22px] lg:px-6 lg:py-5"
              >
                <span
                  className="flex h-8 w-8 flex-none items-center justify-center rounded-full sm:h-10 sm:w-10 lg:h-13 lg:w-13"
                  style={{ background: t.accent }}
                  aria-hidden="true"
                >
                  <svg
                    className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6.5 lg:w-6.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={onAccentOf(t)}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {k.includes("기간") ? (
                      <>
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M3 10h18M8 3v4M16 3v4" />
                      </>
                    ) : (
                      <>
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21a8 8 0 0 1 16 0" />
                      </>
                    )}
                  </svg>
                </span>
                <div className="flex min-w-0 flex-col">
                  <dt className="text-[14px] leading-[1.4] font-bold sm:text-[15px]" style={{ color: inkOf(t) }}>
                    {k}
                  </dt>
                  {/* 학습 기간은 줄바꿈 없이 한 줄로, 그 밖의 긴 내용은 타일 안에서 단어 단위로 줄바꿈 */}
                  <dd
                    className={`m-0 text-[15px] leading-[1.3] font-extrabold text-[#1F1F1F] sm:text-[17px] lg:text-[22px] ${k.includes("기간") ? "whitespace-nowrap" : "break-keep"}`}
                  >
                    {v}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        ) : (
        /* 수업 정보: 흰 박스 안에 줄마다 왼쪽 알약 라벨 · 오른쪽 내용(다른 상세 히어로 정보 박스와 같은 모양) */
        <dl
          className={`mx-0 mt-3 mb-0 box-border grid w-full max-w-[600px] grid-cols-1 gap-2.5 rounded-[18px] bg-white px-4 py-4 shadow-[0_6px_16px_rgba(0,0,0,0.05)] lg:mt-4 lg:gap-3 lg:rounded-[20px] lg:px-6 lg:py-5 ${
            p.heroInfoBorder ? "border-2 border-solid" : ""
          }`}
          style={p.heroInfoBorder ? { borderColor: `${t.accent}99` } : undefined}
        >
          {p.info.map(([k, v]) => (
            <div key={k} className="box-border flex items-center gap-3 text-left lg:gap-4">
              <dt
                className="box-border inline-flex w-[84px] flex-none items-center justify-center rounded-full py-1 text-[15px] leading-[1.5] font-bold lg:w-[96px] lg:text-[15px]"
                style={{ color: inkOf(t), background: `${t.accent}26` }}
              >
                {k}
              </dt>
              <dd className="m-0 flex min-w-0 flex-col text-[15px] leading-[1.5] font-medium break-keep text-[#333333] lg:text-[15px]">
                {v.split("\n").map((line, i) => (
                  <span key={i} className={i > 0 ? "text-[15px] text-[#6B6B6B] lg:text-[15px]" : undefined}>
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        )}
      </div>
    </section>
  );
}
