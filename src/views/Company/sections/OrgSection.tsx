import Title, { CARD, Section } from "@/views/TeacherSpecial/sections/Title";
import type { CompanyVals } from "../useCompany";

type Props = Pick<CompanyVals, "divisions">;

/** 연결선 색 · 직급 박스 */
const LINE = "bg-[#C9C9C9]";
const NODE =
  "relative z-10 inline-flex h-10 min-w-[84px] items-center justify-center rounded-[10px] px-4 text-[15px] font-extrabold text-white lg:h-12 lg:min-w-[120px] lg:text-[18px]";

/**
 * 조직도: 대표이사 → 사장(왼쪽 세 칸 가운데) ─ 부사장(오른쪽 칸)
 *   사장 아래: 교육사업본부 · 미래교육연구소 · 전략기획본부 / 부사장 아래: 경영지원실
 * 연결선은 4칸 격자(칸 사이 간격 0)에 맞춰 그림 — 칸 가운데 = 1/6 · 3/6 · 5/6(왼쪽 세 칸 안), 오른쪽 칸은 1/2
 * 카드 사이 간격은 칸 안쪽 여백(px)으로 줌(격자 간격을 쓰면 연결선 위치가 어긋남)
 */
export default function OrgSection({ divisions }: Props) {
  const left = divisions.slice(0, 3);
  const right = divisions[3];
  return (
    // 한우리선생님 페이지와 같은 섹션 틀 · 왼쪽 정렬 제목(주황 타일 아이콘) — 조직도는 연한 살구색 판 안에
    <Section id="co-org">
      <Title id="co-org" icon="how">
        조직도
      </Title>
      <div className={`${CARD} box-border px-1.5 py-6 lg:px-10 lg:py-10`}>
        <div className="mx-auto flex max-w-[900px] flex-col">
          {/* 대표이사 → 사장 */}
          <div className="grid grid-cols-4">
            <div className="col-span-3 flex flex-col items-center">
              <span className={`${NODE} bg-[#D9360F]`}>대표이사</span>
              <span className={`h-4 w-px lg:h-6 ${LINE}`} aria-hidden="true" />
            </div>
          </div>
          {/* 사장 ─ 부사장: 두 박스 가운데를 잇는 가로선(박스 뒤로 지나감) */}
          <div className="grid grid-cols-4 items-center">
            <div className="relative col-span-3 flex justify-center">
              <span className={`absolute top-1/2 right-0 left-1/2 h-px ${LINE}`} aria-hidden="true" />
              <span className={`${NODE} bg-[#F26522]`}>사장</span>
            </div>
            <div className="relative flex justify-center">
              <span className={`absolute top-1/2 right-1/2 left-0 h-px ${LINE}`} aria-hidden="true" />
              <span className={`${NODE} min-w-0 bg-[#F26522] px-3 lg:min-w-[120px]`}>부사장</span>
            </div>
          </div>
          {/* 사장 · 부사장 아래로 내려가는 세로선 */}
          <div className="grid h-5 grid-cols-4 lg:h-8">
            <div className="col-span-3 flex justify-center">
              <span className={`h-full w-px ${LINE}`} aria-hidden="true" />
            </div>
            <div className="flex justify-center">
              <span className={`h-full w-px ${LINE}`} aria-hidden="true" />
            </div>
          </div>
          {/* 가지: 왼쪽 세 칸 가운데를 잇는 가로선 + 각 칸으로 내려가는 세로선 / 오른쪽 칸은 세로선만 */}
          <div className="grid h-4 grid-cols-4 lg:h-6">
            <div className="relative col-span-3" aria-hidden="true">
              <span className={`absolute top-0 right-[16.667%] left-[16.667%] h-px ${LINE}`} />
              <span className={`absolute top-0 bottom-0 left-[16.667%] w-px ${LINE}`} />
              <span className={`absolute top-0 bottom-0 left-1/2 w-px ${LINE}`} />
              <span className={`absolute top-0 bottom-0 left-[83.333%] w-px ${LINE}`} />
            </div>
            <div className="flex justify-center" aria-hidden="true">
              <span className={`h-full w-px ${LINE}`} />
            </div>
          </div>
          {/* 부서 카드 4개: 머리(연주황 바탕 + 부서명) + 팀 목록 */}
          <ul className="m-0 grid list-none grid-cols-4 p-0">
            {[...left, right].map((d) => (
              <li key={d.name} className="flex px-0.5 lg:px-2">
                <div className="flex w-full flex-col overflow-hidden rounded-[10px] border border-solid border-[#E4E4E4] bg-white lg:rounded-[14px]">
                  <strong className="bg-[#FFEDE0] px-1 py-2 text-center text-[11px] leading-[1.3] font-extrabold tracking-[-0.04em] break-keep text-[#C2410C] lg:py-3 lg:text-[16px] lg:tracking-[-0.02em]">
                    {d.name}
                  </strong>
                  <ul className="m-0 flex list-none flex-col gap-1.5 px-1.5 py-2.5 text-[11px] leading-[1.35] tracking-[-0.03em] break-keep text-[#333333] lg:gap-2 lg:px-4 lg:py-4 lg:text-[15px] lg:tracking-normal">
                    {d.teams.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
