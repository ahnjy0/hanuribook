import SmartLink from "@/components/common/SmartLink";
import type { MainVals } from "../useMain";

type Prog = MainVals["progs"][number];

/**
 * 메인 '한우리 프로그램': 고른 탭의 프로그램을 한 번에 모두 보여 주는 표지 카드 목록(넘김 없음)
 * - 모바일 2열 · 태블릿 3열 · 데스크톱 6열 폭으로 고정 — 탭이 달라도 카드 크기가 같음
 *   (데스크톱: 6개 이하는 한 줄 가운데 정렬, 7개 이상(초등)은 다음 줄로 넘어가 가운데 정렬)
 * - 교재 표지 높이는 카드 폭에 맞춰(카드 폭의 78%, 최대 200px) — 여러 권이면 뒤 권이 오른쪽 · 위로 조금씩 비켜 쌓임
 */
export default function CoverGrid({ progs, label }: { progs: Prog[]; label: string }) {
  return (
    <ul
      className="reveal m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center lg:gap-4"
      aria-label={`${label} 프로그램`}
    >
      {progs.map((p) => (
        // 카드 폭 기준(cqw)으로 표지 크기를 정하기 위해 카드를 크기 기준 상자로 둠
        // 데스크톱 카드 폭: (전체 - 사이 간격 16px × 5) ÷ 6
        <li key={p.title} className="box-border lg:w-[calc((100%-80px)/6)] lg:flex-none" style={{ minWidth: 0, containerType: "inline-size" }}>
          <SmartLink
            className="group box-border flex h-full flex-col items-center gap-3 rounded-[20px] bg-white px-3 pt-5 pb-4 text-center text-[#1F1F1F] no-underline ring-1 ring-[#F6E1D3] transition-[box-shadow] duration-300 hover:shadow-[0_8px_18px_rgba(0,0,0,0.10)] lg:rounded-[24px] lg:px-3 lg:pt-7 lg:pb-6"
            href={p.href}
          >
            {/* 교재 표지: 첫 권이 맨 앞, 다음 권들은 뒤에 겹쳐 보임(--h: 표지 높이) */}
            <span
              className="flex items-end justify-center pt-3 transition-transform duration-300 group-hover:-translate-y-1"
              style={{ ["--h" as string]: "min(200px, 78cqw)" }}
            >
              {(p.covers ?? []).map((src, ci) => (
                <img
                  key={src}
                  className="block w-auto flex-none rounded-[6px] border border-solid border-[rgba(0,0,0,0.08)]"
                  style={{
                    height: "var(--h)",
                    zIndex: 10 - ci,
                    // 뒤 권: 표지 폭(높이의 0.75배) 중 0.11배만 보이게 겹치고, 위로 조금씩 올림
                    marginLeft: ci === 0 ? 0 : "calc(var(--h) * -0.64)",
                    translate: `0 calc(var(--h) * ${-0.045 * ci})`,
                  }}
                  src={src}
                  width={400}
                  height={533}
                  alt={ci === 0 ? `${p.title} 교재 표지` : ""}
                  loading="lazy"
                />
              ))}
            </span>
            {/* 라벨 줄: 특강은 분야(진한 특강색 알약) → 연령, 정규 · 심화는 연령 라벨만 */}
            <span className="flex flex-wrap items-center justify-center gap-1.5">
              {p.field && (
                <span
                  className="rounded-full px-3 py-1 text-[14px] leading-[1.4] font-extrabold lg:text-[15px]"
                  style={{ background: p.tone.badge?.bg ?? p.tone.ink, color: p.tone.badge?.fg ?? "#FFFFFF" }}
                >
                  {p.field}
                </span>
              )}
              <span
                className="rounded-full px-3 py-1 text-[14px] leading-[1.4] font-bold lg:text-[15px]"
                style={{ background: p.tone.soft, color: p.tone.fg ?? p.tone.ink }}
              >
                {p.age}
              </span>
            </span>
            {/* 프로그램 이름 */}
            <span
              className="-mt-1 flex items-center justify-center gap-1 text-[16px] leading-[1.35] font-extrabold break-keep lg:text-[18px]"
            >
              {p.title}
              <span className="text-[#C2410C] transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                ›
              </span>
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
