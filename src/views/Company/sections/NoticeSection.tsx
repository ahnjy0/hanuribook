import Title, { Section } from "@/views/TeacherSpecial/sections/Title";
import { NAVY, NAVY_CARD, type CompanyVals } from "../useCompany";

type Props = Pick<CompanyVals, "notices">;

/**
 * 감사 의견(연한 남색 카드 + 남색 재무상태표 버튼) → 공고 목록(제목 · 공고일자 + 다운로드 버튼)
 * 한우리선생님 페이지와 같은 섹션 틀 · 왼쪽 정렬 제목(남색 타일 아이콘)
 * 재무상태표 · 공고 파일은 받으면 href 에 연결(지금은 자리표시 "#" — 눌러도 이동하지 않음)
 */
export default function NoticeSection({ notices }: Props) {
  return (
    <>
      <Section id="co-audit">
        <Title id="co-audit" icon="results" color={NAVY}>
          감사 의견
        </Title>
        <div className={`${NAVY_CARD} flex flex-col gap-2 p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:p-8`}>
          <div className="flex flex-col gap-2">
            <p className="m-0 text-[15px] leading-[1.7] break-keep text-[#333333] lg:text-[17px]">
              제 22기 재무제표는 한국채택국제회계기준에 따라 중요성의 관점에서 공정하게 표시하고 있습니다.
            </p>
            <p className="m-0 text-[14px] text-[#555555] lg:text-[16px]">한울회계법인 대표이사 남기봉</p>
          </div>
          <a
            className="mt-2 inline-flex h-12 flex-none items-center justify-center self-start rounded-full bg-[#14234A] px-6 text-[15px] font-bold text-white no-underline transition-colors duration-300 hover:bg-[#0E1A38] lg:mt-0 lg:h-13 lg:self-center lg:px-7 lg:text-[16px]"
            href="#"
          >
            한우리열린교육 재무상태표
          </a>
        </div>
      </Section>

      <Section id="co-notice">
        <Title id="co-notice" icon="guide" color={NAVY}>
          공고
        </Title>
        <ul className="m-0 flex list-none flex-col border-0 border-t-2 border-solid border-[#1F1F1F] p-0">
          {notices.map((n) => (
            <li
              key={n.title}
              className="flex items-center gap-3 border-0 border-b border-solid border-[#E4E4E4] py-3.5 lg:gap-6 lg:px-2 lg:py-5"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] leading-[1.5] font-medium break-keep text-[#1F1F1F] lg:text-[17px]">{n.title}</span>
                {n.date && <span className="text-[13px] text-[#6B6B6B] lg:text-[14px]">공고일자 : {n.date}</span>}
              </div>
              <a
                className="inline-flex h-9 flex-none items-center justify-center rounded-[8px] border border-solid border-[#D6D6D6] bg-white px-3 text-[13px] font-semibold text-[#333333] no-underline transition-colors duration-300 hover:border-[#14234A] hover:text-[#14234A] lg:h-10 lg:px-4 lg:text-[14px]"
                href={n.href}
                aria-label={`${n.title} 다운로드`}
              >
                다운로드
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
