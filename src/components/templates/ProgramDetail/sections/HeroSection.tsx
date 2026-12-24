import SmartLink from "@/components/common/SmartLink";
import SectionLabel from "@/components/common/SectionLabel";
import type { ProgramDetailVals } from "../useProgramDetail";

type Props = Pick<ProgramDetailVals, "p"> & {
  /** 히어로에 표지 대신 교재 구성 이미지 + 구성 상세 목록을 보여 줄 때(예: 과학탐탐) */
  kit?: {
    items: { name: string; sub?: string }[];
    img: { src: string; w: number; h: number };
    /** 교재 표지(있으면 세트 이미지 대신 표지를 부채꼴 배치 · 모션으로) */
    covers?: { title: string; src: string; w: number; h: number }[];
    accent: string;
    /** 과정 강조색의 진한 톤(히어로 핵심 문구용) */
    strong?: string;
    /** true면 수업 정보 박스에 '교재 구성' 줄을 넣지 않음(본문 설명 섹션에서 보여 주는 과정, 예: 과학탐탐) */
    hideRow?: boolean;
  };
};

export default function HeroSection({ p, kit }: Props) {
  // 초등심화 상세: 전체 과정 이동 버튼 없음, 학년 라벨은 공통 섹션 라벨(유아정규 라벨과 같은 알약 모양)
  const adv = p.group === "advanced";
  // 유아정규식 타이틀(보조 문구가 있는 페이지, 예: 과학탐탐): 유아정규 히어로처럼 한 단 가운데 정렬
  // (라벨 → 제목 → 보조·핵심 문구 → 교재 이미지 → 수업 정보 카드)
  const center = p.sloganSub !== undefined; // 빈 문자열("")이어도 유아정규식(보조 문구만 생략)
  // 수업 정보(대상 · 학습 기간 · 교재 구성): 흰 박스 안에 항목을 위에서 아래로 한 줄씩(세로 정렬)
  // - 줄마다 왼쪽: 항목명(과정 강조색 보통 굵기) / 오른쪽: 내용, 줄 사이 옅은 구분선
  const rows: [string, React.ReactNode][] = [
    ...(p.info ?? []),
    ...(kit && !kit.hideRow
      ? [
          [
            "교재 구성",
            // 교재 구성 내용: 문장처럼 가로로 이어서 나열, 항목 사이는 쉼표(,)로 구분.
            // 좁은 휴대폰에서도 항목마다 줄이 나뉘어 세로 목록처럼 보이지 않도록, 항목 안에서도 단어 단위로 자연스럽게 줄바꿈(inline + break-keep)
            <ul key="kit" className="m-0 list-none p-0 break-keep">
              {kit.items.map((it, j) => (
                <li key={it.name} className="inline">
                  {j > 0 && " "}
                  {it.name}
                  {it.sub && <span className="ml-1 text-[15px] font-normal text-[#6B6B6B] lg:text-[15px]">({it.sub})</span>}
                  {j < kit.items.length - 1 && ","}
                </li>
              ))}
            </ul>,
          ] as [string, React.ReactNode],
        ]
      : []),
  ];
  // 대상 · 학습 기간 타일(교재 구성 줄을 뺀 과정, 예: 과학탐탐): 단기특강 히어로와 같은 모양
  // 가로로 나란한 흰 타일 2개 — 과정색 동그라미 아이콘(대상: 사람 / 기간: 달력) + 작은 라벨 + 큰 굵은 값
  const infoTiles = (
    <dl className="mx-0 mt-0 mb-0 box-border grid w-full max-w-[520px] animate-card-rise grid-cols-2 gap-2 [animation-delay:300ms] motion-reduce:animate-none lg:gap-4">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="box-border flex items-center gap-2 rounded-[18px] bg-white px-2.5 py-3.5 text-left shadow-[0_6px_16px_rgba(0,0,0,0.05)] sm:gap-3 sm:px-4 lg:gap-4 lg:rounded-[22px] lg:px-6 lg:py-5"
        >
          <span
            className="flex h-8 w-8 flex-none items-center justify-center rounded-full sm:h-10 sm:w-10 lg:h-13 lg:w-13"
            style={{ background: kit?.accent ?? "#6B6B6B" }}
            aria-hidden="true"
          >
            <svg
              className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6.5 lg:w-6.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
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
            <dt className="text-[14px] leading-[1.4] font-bold sm:text-[15px]" style={{ color: kit?.strong ?? kit?.accent ?? "#6B6B6B" }}>
              {k}
            </dt>
            {/* 값에 괄호 설명이 있으면(예: 12개월 (인물편 9개월, 통사편 3개월)) 괄호 부분은 아래 줄에 작은 회색 글자로 */}
            <dd className="m-0 text-[15px] leading-[1.3] font-extrabold break-keep text-[#1F1F1F] sm:text-[17px] lg:text-[22px]">
              {typeof v === "string" && v.includes(" (") ? (
                <>
                  {v.slice(0, v.indexOf(" ("))}
                  <span className="block text-[13px] font-semibold text-[#555555] sm:text-[14px] lg:text-[15px]">{v.slice(v.indexOf(" (") + 1)}</span>
                </>
              ) : (
                v
              )}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
  const infoBox = (cls: string) =>
    rows.length > 0 && (
      // box-border: 리셋(Preflight)이 없어 기본이 content-box → 폭 넘침 방지
      <dl
        // 스타일: 흰 박스 안에 줄을 위에서 아래로(세로 정렬), 구분선 없이 줄 간격으로 구분.
        // 항목명은 강조색 연한 바탕의 알약 라벨(같은 너비) → 내용과 한눈에 구분
        // 테두리: 과정 강조색 60%(#RRGGBB + 99), 2px — 연한 히어로 바탕 위에서 박스 경계가 또렷하게
        className={`m-0 box-border grid-cols-1 gap-2.5 rounded-[18px] border-2 border-solid bg-white px-4 py-4 shadow-[0_6px_16px_rgba(0,0,0,0.05)] lg:gap-3 lg:rounded-[20px] lg:px-6 lg:py-5 ${cls}`}
        style={{ borderColor: `${kit?.accent ?? "#6B6B6B"}99` }}
      >
        {rows.map(([k, v]) => (
          <div key={k} className="box-border flex items-center gap-3 text-left lg:gap-4">
            {/* 항목명(대상 · 학습 기간 · 교재 구성): 알약 라벨 — 강조색 글자 + 강조색 10% 바탕(과정 라벨과 같은 톤), 굵게, 고정 너비 가운데 */}
            <dt
              className="box-border inline-flex w-[78px] flex-none items-center justify-center rounded-full py-1 text-[15px] leading-[1.5] font-bold lg:w-[88px] lg:text-[15px]"
              style={{ color: kit?.accent ?? "#6B6B6B", background: `${kit?.accent ?? "#6B6B6B"}1A` }}
            >
              {k}
            </dt>
            {/* 내용(초등 3학년 · 12개월 · 교재 구성): 강조 없이 보통 굵기 — 세 줄 모두 같은 글자 모양 */}
            <dd className="m-0 min-w-0 text-[15px] leading-[1.5] font-medium break-keep text-[#333333] lg:text-[15px]">{v}</dd>
          </div>
        ))}
      </dl>
    );
  // 설명글(가운데 정렬 타이틀용): 보조 문구 + 핵심 문구
  // 핵심 문구: 과정 강조색의 진한 톤(과학탐탐 #1F5E60 · 한국사 #7C2D12 · 지리 #1E3A70 · 세계사 #44287F), 장식 없이 굵은 글자만
  const sloganBlock = (
    <p className="m-0 flex flex-col items-center gap-1 break-keep lg:gap-1.5">
      {p.sloganSub && <span className="text-[15px] leading-[1.4] font-semibold text-[#4A4A4A] lg:text-[18px]">{p.sloganSub}</span>}
      <span
        className="text-[18px] leading-[1.4] font-bold tracking-[-0.03em] lg:text-[28px]"
        style={{ color: kit?.strong ?? kit?.accent ?? "#1F1F1F" }}
      >
        {p.slogan}
      </span>
    </p>
  );
  return (
    <section
      // 초등심화 상세: 유아정규 히어로처럼 아래 좌우 모서리 둥글게
      className={`relative ${adv ? "overflow-hidden rounded-b-[32px]" : ""}`}
      style={{ background: p.tint }}
      aria-labelledby="d-h"
    >
      {/* 배경 이미지(heroBg, 예: 과학탐탐): 히어로 배경색 위에 반복 없이 한 장
          - 모바일·태블릿: 히어로 전체를 채움(cover, 위쪽 가운데 기준)
          - 데스크톱: 너비 lgW(기본 1200px)로 줄여 가로 가운데 · 위에서 40px — 무늬가 너무 크게 보이지 않게, 로고 쪽으로 올려 배치
          투명도 없이 원본 진하기 그대로. 장식이라 화면 읽기에서 숨김 */}
      {p.heroBg && (
        <div
          // repeat(예: 똑똑 한국사): 옅은 무늬 타일을 가로세로로 반복해 히어로 전체에 깔기 — 모바일 한 칸 300px, 데스크톱 lgW.
          className={`pointer-events-none absolute inset-0 bg-top select-none lg:[background-position:center_40px] lg:[background-size:var(--hero-bg-w)_auto] ${
            p.heroBg.repeat ? "bg-repeat [background-size:300px_auto]" : "bg-cover bg-no-repeat"
          }`}
          style={{ backgroundImage: `url(${p.heroBg.src})`, "--hero-bg-w": `${p.heroBg.lgW ?? 1200}px` } as React.CSSProperties}
          aria-hidden="true"
        />
      )}
      <div className={`relative mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-4.5 px-5 ${center ? "pt-14 pb-10 lg:pt-24 lg:pb-20" : "pt-5 pb-8"}`}>
        {!adv && (
        <SmartLink
          className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold text-[#333333] no-underline"
          href={p.back}
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#4A4A4A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          {`${p.sub} 전체 과정`}
        </SmartLink>
        )}
        <div className={center ? "flex flex-col items-center gap-6 text-center lg:gap-8" : "grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12"}>
          <div className={`flex flex-col gap-3 ${center ? "items-center" : ""}`}>
            {/* 학년 라벨 줄: 수업 정보 박스(info)가 있는 페이지는 대상 학년이 박스에 나오므로 숨김(예: 과학탐탐) */}
            {!p.info && (
            <div className="flex flex-wrap items-center gap-1.5">
              {adv ? (
                <SectionLabel color="#C2410C" bg="#FFFFFF">
                  {p.grade}
                </SectionLabel>
              ) : (
                <span className="rounded-[6px] bg-white px-2.5 py-1 text-[15px] font-bold text-[#C2410C]">
                  {p.grade}
                </span>
              )}
              {/* 분야 문구(focus): 비어 있으면 표시하지 않음(예: 과학탐탐) */}
              {p.focus && (
                <span className={`text-[15px] font-semibold text-[#333333] ${adv ? "lg:mb-2.5" : ""}`}>{p.focus}</span>
              )}
            </div>
            )}
            {/* 정보 묶음 구분(수업 정보가 있는 페이지, 예: 과학탐탐):
                ① 제목 + 슬로건 ② 설명 + 태그 ③ (구분선) 대상·학습 기간 — 묶음 안은 촘촘히, 묶음 사이는 넓게 */}
            <div className={`flex flex-col ${center ? "items-center" : ""} ${p.info ? "gap-1.5 lg:gap-2" : "gap-3"}`}>
              {center ? (
                // 유아정규 히어로와 같은 타이틀 스타일: 큰 제목(36/56px) → 보조 문구(작고 중간 굵기) + 핵심 문구(크고 굵게)
                <>
                  {/* 제목 묶음: 반짝이(sparkle)를 로고 위에 겹치려고 감쌈 — 변형(transform) 없는 감싸개라 h1의 multiply 합성은 그대로 배경과 섞임 */}
                  <div className="relative mx-0 mt-1 mb-1 lg:mt-2 lg:mb-2">
                  <h1 className={`m-0 animate-pop-in ${p.logo ? "mix-blend-multiply" : ""} text-[36px] leading-[1.2] font-extrabold tracking-[-0.03em] motion-reduce:animate-none lg:text-[56px]`} id="d-h">
                    {/* 로고 이미지가 있으면 글자 제목 대신 로고(초등심화 4과정). 높이 고정(모바일 64px · 데스크톱 96px), 너비는 비율대로.
                        흰 바탕이 있는 로고(과학탐탐)도 배경색에 묻히도록 제목(h1)에 multiply 합성 — 모션(transform)이 h1에 있어 img가 아닌 h1에 줌 */}
                    {p.logo ? (
                      <img
                        className={`mx-auto block w-auto ${p.logo.size ?? "h-20 lg:h-[120px]"}`}
                        src={p.logo.src}
                        width={p.logo.w}
                        height={p.logo.h}
                        alt={p.title}
                      />
                    ) : (
                      p.title
                    )}
                  </h1>
                  {/* 돋보기 반짝이(과학탐탐): 로고 속 반짝이 자리에 흰 반짝이 이미지를 겹쳐 커졌다 작아지며 반짝임(twinkle)
                      h1 바깥에 둬서 multiply 합성에 묻히지 않음(흰색이 그대로 보임). 로고가 나타난(pop-in) 뒤 0.8초부터 시작, 동작 줄이기 설정 시 멈춤 */}
                  {p.logo?.sparkle && (
                    <img
                      className="pointer-events-none absolute block h-auto animate-twinkle select-none motion-reduce:animate-none"
                      style={{ left: `${p.logo.sparkle.left}%`, top: `${p.logo.sparkle.top}%`, width: `${p.logo.sparkle.width}%`, animationDelay: "800ms" }}
                      src={p.logo.sparkle.src}
                      width={p.logo.sparkle.w}
                      height={p.logo.sparkle.h}
                      alt=""
                      aria-hidden="true"
                    />
                  )}
                  </div>
                  {/* 교재 표지가 있는 과정(과학탐탐)은 설명글을 표지 아래로 옮김 */}
                  {!kit?.covers && sloganBlock}
                </>
              ) : (
                <>
                  <h1 className="m-0 animate-pop-in text-[32px] font-extrabold tracking-[-0.02em] motion-reduce:animate-none lg:text-[42px]" id="d-h">
                    {p.title}
                  </h1>
                  <p className="m-0 text-[18px] leading-[1.45] font-bold text-[#D94E0F]">{p.slogan}</p>
                </>
              )}
            </div>
            {/* 설명 + 태그 묶음: 둘 다 비어 있으면 그리지 않음(예: 과학탐탐) */}
            {(p.long || p.tags) && (
            <div className={p.info ? "mt-2 lg:mt-3" : ""}>
              <div className={`flex min-w-0 flex-col ${p.info ? "gap-2" : "gap-3"}`}>
                {p.long && <p className="m-0 text-[15px] leading-[1.7] text-[#222222]">{p.long}</p>}
                {/* 태그: "  "(공백 두 칸)으로 나눠 각각 따로 표시 — 띄어쓰기가 있는 태그(예: #탐구 역량)도 구분되게. 비어 있으면 표시 안 함 */}
                {p.tags && (
                <ul className="m-0 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-[15px] font-semibold text-[#333333]">
                  {p.tags.split(/\s{2,}/).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                )}
              </div>
            </div>
            )}
            {/* 수업 정보 — 데스크톱: 왼쪽 글 영역 아래 */}
            {!center && infoBox("hidden lg:mt-4 lg:grid")}
          </div>
          {/* 교재 표지가 있으면 표지 → 설명글 순서, 없으면 아래 세트 이미지 · 표지 · 자리표시 중 하나 */}
          {kit?.covers ? (
            // 교재 표지(과학탐탐): 유아정규 · 초등정규 히어로와 같은 부채꼴 배치 · 모션
            // 오른쪽에서 미끄러지며 나타남(book-in, 1초) — 0.5초 간격으로 차례로. 동작 줄이기 설정 시 없음
            <div className="relative mx-auto my-1 w-[90%] max-w-[420px] lg:my-2 lg:max-w-[540px]">
              <div className="relative pt-[64%]">
                {kit.covers.map((b, i, all) => {
                  const n = all.length;
                  const mid = (n - 1) / 2;
                  const off = i - mid;
                  const front = i === Math.floor(mid);
                  return (
                    <img
                      key={b.src}
                      className={`absolute box-border block aspect-[448/602] h-auto w-[40%] origin-bottom animate-book-in rounded-[4px] border border-solid border-[rgba(0,0,0,0.1)] object-cover motion-reduce:animate-none ${
                        front ? "shadow-[-8px_0_12px_-6px_rgba(0,0,0,0.2),8px_0_12px_-6px_rgba(0,0,0,0.2)]" : ""
                      }`}
                      style={{
                        left: `${30 + off * 27}%`,
                        top: `${Math.abs(off) * 7}%`,
                        rotate: `${off * 10}deg`,
                        zIndex: n * 2 - Math.abs(off) * 4 - (off > 0 ? 1 : 0),
                        animationDelay: `${500 + i * 500}ms`,
                      }}
                      src={b.src}
                      width={b.w}
                      height={b.h}
                      alt={`${b.title} 교재 표지`}
                    />
                  );
                })}
              </div>
            </div>
          ) : null}
          {kit?.covers ? (
            // 설명글: 교재 표지 바로 아래(과학탐탐) — 표지 묶음 아래 빈 공간만큼 위로 당겨 표지에 붙임
            <div className="-mt-3 lg:-mt-10">{sloganBlock}</div>
          ) : kit ? (
            // 교재 구성 세트 이미지(구성 상세는 대상·학습 기간과 같은 정보 카드에 표시). 모션은 표지와 같은 card-rise
            <div className="w-full max-w-[720px] animate-card-rise motion-reduce:animate-none" style={{ animationDelay: "300ms" }}>
              <img
                className="block h-auto w-full"
                src={kit.img.src}
                width={kit.img.w}
                height={kit.img.h}
                alt={`${p.title} 교재 구성: ${kit.items.map((k) => k.name).join(", ")}`}
              />
            </div>
          ) : p.src ? (
            // 실제 이미지가 있으면 자리표시 박스 대신 이미지(세로형)를 영역 가운데에 표시
            <div className="box-border flex h-52 items-center justify-center lg:h-[352px] lg:py-8">
              {/* 데스크톱: 영역 높이는 늘리고 위아래 안쪽 여백(32px)을 줘서 표지 크기(288px)는 그대로, 위아래 여백만 넓게 */}
              {/* 모션: 유아정규 히어로 교재 카드와 같게 — 페이지가 열릴 때 아래에서 떠오르며 나타남(card-rise, 0.15초 뒤). 동작 줄이기 설정 시 없음 */}
              <div className="h-full animate-card-rise motion-reduce:animate-none" style={{ animationDelay: "300ms" }}>
                <img
                  className="block h-full w-auto max-w-full rounded-[10px] object-contain shadow-[0_14px_30px_rgba(0,0,0,0.18)]"
                  src={p.src}
                  alt={`${p.title} 교재 표지`}
                />
              </div>
            </div>
          ) : (
            <div className="flex h-50 items-center justify-center rounded-[24px] border border-dashed border-[#D9C9BC] bg-white text-center text-[15px] text-[#6B5A4C] lg:h-80">{`[이미지] ${p.img}`}</div>
          )}
          {/* 수업 정보 — 모바일·태블릿: 교재 이미지 아래
              가운데 정렬(과학탐탐): 교재 이미지처럼 아래에서 떠오르며 나타남(card-rise) — 이미지(0.15초) 다음 0.3초 뒤 차례로. 동작 줄이기 설정 시 없음 */}
          {center && kit?.hideRow && rows.length > 0 && rows.length <= 2
            ? infoTiles
            : center
            ? infoBox("grid w-full max-w-[640px] animate-card-rise [animation-delay:300ms] motion-reduce:animate-none")
            : infoBox("grid lg:hidden")}
        </div>
      </div>
    </section>
  );
}
