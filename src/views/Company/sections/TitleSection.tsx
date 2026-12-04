import { Fragment, type ReactNode } from "react";

/**
 * 사진 배경 설정(페이지마다 사진 구도가 달라 위치 · 크기 · 여백을 따로 줌)
 * - cls: 사진 크기 · 위치 클래스
 * - flip: true 면 사진을 좌우로 뒤집음(밝은 부분을 글 반대쪽으로 보낼 때)
 */
export type HeroBg = { src: string; cls: string; flip?: boolean };

/**
 * 사업 영역 건물 사진 설정: 위쪽(하늘)을 보여 줘 글 뒤로 건물 간판('한우리' 글자 · 로고)이 겹치지 않게
 * - 모바일: 글 아래에 빈 공간(아래 여백)을 두고, 사진을 화면 폭의 200%로 깔아 회사 로고(말풍선 + '한우리')가
 *   그 공간 오른쪽에 들어오게(가로 23% · 세로 32% 지점) — 글 뒤는 하늘
 * - 태블릿: 모바일과 같은 방식(글 아래 빈 공간을 조금 더) — 사진 130% · 왼쪽 · 세로 38% 지점
 * - 데스크톱: 사진을 화면 폭의 125%로 깔고 왼쪽 · 위에서 49% 지점 → 회사 로고 전체가 글 오른쪽(가운데 높이)에
 * - 큰 데스크톱(1280px~): 사진을 작게 — 히어로 높이의 240% 크기로 오른쪽에 맞추고(세로 49% 지점, 1536px~ 50%)
 *   화면 오른쪽 끝에서 100px 안쪽에 맞춰(조금 왼쪽으로 — 1280~1439px 는 글과 겹치지 않게 40px) 로고 · '한우리' 글자가 글 오른쪽에 오게
 *   사진 양쪽 끝은 마스크로 남색 바탕에 서서히 스며들게(오른쪽 끝 100 → 180px, 왼쪽 끝 720 → 1060px, 1536px~ 800 → 1180px)
 */
export const BUILDING_BG: HeroBg = {
  src: "https://cdn.hanuribook.com/img/hanuribook/company_building.jpg",
  cls: "bg-[length:200%_auto] bg-[23%_32%] md:bg-[length:130%_auto] md:bg-[0%_38%] lg:bg-[length:125%_auto] lg:bg-[left_49%] xl:bg-[length:auto_240%] xl:bg-[right_40px_top_49%] xl:[mask-image:linear-gradient(to_left,transparent_40px,#000_120px,#000_660px,transparent_1000px)] min-[1440px]:bg-[right_100px_top_49%] min-[1440px]:[mask-image:linear-gradient(to_left,transparent_100px,#000_180px,#000_720px,transparent_1060px)] 2xl:bg-[right_100px_top_50%] 2xl:[mask-image:linear-gradient(to_left,transparent_100px,#000_180px,#000_800px,transparent_1180px)]",
};

/**
 * 회사소개 히어로: 짙은 남색 바탕(사진이 있으면 사진 + 남색막) 위 흰 글자, 아래 둥근 모서리
 * 높이: 회사소개 모든 페이지가 같게 — 사업 영역 히어로(건물 사진 + 글 아래 로고 자리) 높이에 맞춘 고정값
 *   모바일 396px · 태블릿 404px · 데스크톱 388px · 넓은 화면 436px, 글은 위쪽 여백(56 / 96 / 112px)부터 위에서 아래로
 * 모바일: 글 → aside 위아래 / 데스크톱: 글(왼쪽) · aside(오른쪽) 1:1. aside 가 없으면 글만
 */
export default function TitleSection({
  id,
  title,
  desc,
  descMobile,
  aside,
  bg,
}: {
  id: string;
  title: ReactNode;
  /** 설명글: 줄 단위 배열 — 태블릿 이상에서 이 단위로 줄바꿈 */
  desc?: string[];
  /** 모바일 설명글 줄(좁은 화면용으로 더 짧게 나눔). 없으면 desc 를 단어 단위로 자연스럽게 넘김 */
  descMobile?: string[];
  aside?: ReactNode;
  /** 배경 사진(있을 때): 사진을 히어로 전체에 깔고 그 위에 짙은 남색막을 덮음(글은 흰색) */
  bg?: HeroBg;
}) {
  return (
    <section
      // 배경색: 짙은 남색(#14234A) — 사진이 있는 페이지는 사진 아래 바탕 + 사진 위 남색막, 없는 페이지는 남색 단색
      className="relative box-border h-[396px] overflow-hidden rounded-t-none rounded-b-[32px] bg-[#14234A] px-0 pt-14 md:h-[404px] lg:h-[388px] lg:pt-24 2xl:h-[436px] 2xl:pt-28"
      aria-labelledby={id}
    >
      {bg && (
        <>
          {/* 바깥 판: 좌우 뒤집기(flip) 전용 */}
          <div className="pointer-events-none absolute inset-0" style={bg.flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
            {/* 사진(움직임 없음): 반투명(40%) — 남색 바탕에 은은하게 스며들게 */}
            <div
              className={`absolute inset-0 bg-no-repeat opacity-40 ${bg.cls}`}
              style={{ backgroundImage: `url(${bg.src})` }}
            />
          </div>
          {/* 사진 위 짙은 남색막(#0E1A38, 45% — 사진이 반투명이라 막은 조금 옅게): 남색 톤을 맞추고 글이 잘 읽히게 */}
          <div className="pointer-events-none absolute inset-0 bg-[rgba(14,26,56,0.45)]" aria-hidden="true" />
        </>
      )}
      <div
        className={`relative mx-auto my-0 box-border grid max-w-[1200px] grid-cols-1 items-center gap-6 px-5 lg:gap-10 ${aside ? "lg:grid-cols-2" : ""}`}
      >
        <div className="flex flex-col items-start gap-3 text-left lg:gap-4">
          {/* 글 모션: 페이지가 열리면 제목 → 주황 선(0.15초 뒤) → 설명글(0.3초 뒤) 순서로 아래에서 떠오르며 나타남(card-rise)
              동작 줄이기 설정 시 없음 */}
          {/* 제목: 크게(28 → 44px) · 촘촘한 줄 간격 · 흰 글자 + 밝은 주황 강조(span), 사진 위에서도 또렷하게 옅은 그림자 */}
          <h1
            className="m-0 animate-card-rise text-[28px] leading-[1.3] font-extrabold tracking-[-0.03em] break-keep text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.35)] md:text-[34px] lg:text-[44px] lg:leading-[1.25] motion-reduce:animate-none [&_span]:text-[#FFB27A]"
            id={id}
          >
            {title}
          </h1>
          {desc && (
            <>
              {/* 제목과 설명글 사이 짧은 주황 선 */}
              <span
                className="mt-1 h-[3px] w-10 animate-card-rise rounded-full bg-[#FF9A62] [animation-delay:150ms] motion-reduce:animate-none lg:mt-2 lg:w-12"
                aria-hidden="true"
              />
              {/* 설명글: 줄 단위로 직접 나눔 — 모바일은 descMobile(짧은 줄), 태블릿 이상은 desc(의미 단위 줄)
                  두 문단 중 화면에 맞는 하나만 보임(다른 하나는 display:none 이라 화면 읽기에서도 한 번만 읽힘)
                  글자는 보통 굵기의 옅은 흰색(제목보다 한 단계 약하게) + 옅은 그림자 */}
              {(
                [
                  [descMobile ?? desc, "md:hidden"],
                  [desc, "max-md:hidden"],
                ] as const
              ).map(([lines, hide]) => (
                <p
                  key={hide}
                  className={`m-0 animate-card-rise text-[15px] leading-[1.75] font-normal tracking-[-0.02em] break-keep text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] [animation-delay:300ms] motion-reduce:animate-none lg:text-[18px] lg:leading-[1.75] ${hide}`}
                >
                  {lines.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </p>
              ))}
            </>
          )}
        </div>
        {aside}
      </div>
    </section>
  );
}
