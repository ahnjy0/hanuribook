import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import Title, { Section } from "@/views/TeacherSpecial/sections/Title";
import TitleSection, { type HeroBg } from "./sections/TitleSection";
import { NAVY } from "./useCompany";
import { HISTORY } from "./historyData";

/**
 * 책 사진 배경: 밝은 책장이 왼쪽 아래, 어두운 배경이 오른쪽 위인 사진
 * → 좌우로 뒤집어 책장을 오른쪽으로 보내고, 왼쪽 글 뒤는 남색이 오게
 * 사진 크기: 히어로 높이의 110%로 아래 · 오른쪽(뒤집기 전 왼쪽)에 맞춤
 * 사진이 끝나는 가장자리는 마스크로 서서히 투명하게(뒤집기 전 기준이라 to_right = 화면에서는 글 쪽)
 * 투명해지는 구간은 사진 폭(= 히어로 높이 × 1.1 × 1.5)에 맞춰 px 로
 * 큰 데스크톱(1280px~): 사업 영역 히어로와 같은 자리 — 화면 오른쪽 끝에서 40px(1440px~ 100px) 안쪽, 양쪽 끝 스며듦 구간도 같게
 *   (뒤집혀 있어 left · to_right 가 화면에서는 오른쪽) 사진은 히어로 높이의 135%(폭 약 1000px)
 */
const BOOK_BG: HeroBg = {
  src: "https://cdn.hanuribook.com/img/hanuribook/company_edu.jpg",
  cls: "bg-[length:auto_110%] bg-[left_bottom] [mask-image:linear-gradient(to_right,#000_220px,transparent_440px)] md:[mask-image:linear-gradient(to_right,#000_260px,transparent_480px)] lg:bg-[left_100px_bottom] lg:[mask-image:linear-gradient(to_right,transparent_100px,#000_180px,#000_460px,transparent_760px)] xl:bg-[length:auto_135%] xl:bg-[left_40px_bottom] xl:[mask-image:linear-gradient(to_right,transparent_40px,#000_120px,#000_660px,transparent_1000px)] min-[1440px]:bg-[left_100px_bottom] min-[1440px]:[mask-image:linear-gradient(to_right,transparent_100px,#000_180px,#000_720px,transparent_1060px)] 2xl:[mask-image:linear-gradient(to_right,transparent_100px,#000_180px,#000_800px,transparent_1180px)]",
  flip: true,
};

/**
 * 회사소개 > 연혁: 사업 영역 · 교육 철학과 같은 레이아웃 · 색(짙은 남색 + 주황 포인트)
 * 히어로(책 사진 + '35년간 올곧은 교육 철학을 지켜왔습니다') → 시대별 섹션 3개(제목 + 연도별 심플 목록)
 */
export default function CompanyHistory() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-pretendard tracking-[-0.03em] text-[#1F1F1F]">
      <Header active="company" sub="연혁" crumbs={"회사소개 > 연혁"} />
      <main className="flex-[1_0_auto] pb-16 lg:pb-24">
        <TitleSection
          id="co-title"
          title={
            <>
              <span>35년간</span> 올곧은
              <br />
              교육 철학을 지켜왔습니다
            </>
          }
          desc={["다른 무엇도 아닌 우리 아이들의 교육이기에,", "빠른 길이 아닌 바른 길을 걸어왔습니다."]}
          bg={BOOK_BG}
        />

        {HISTORY.map((era, ei) => (
          <Section key={era.id} id={`hist-${era.id}`} first={ei === 0}>
            {/* 시대 제목: 앞부분(em)은 굵게, 나머지는 보통 굵기 */}
            <Title id={`hist-${era.id}`} icon={era.icon} color={NAVY}>
              <span>
                {era.em}
                <span className="font-medium text-[#444444]">{era.rest}</span>
              </span>
            </Title>
            {/* 심플 목록: 카드 · 상자 없이 연도별 한 줄씩, 연도 사이는 가는 선
                왼쪽 연도(주황) / 오른쪽 월(남색) + 내용. 목록 맨 위만 진한 남색 선으로 시작 */}
            <ol className="m-0 mt-1 flex list-none flex-col border-0 border-t-2 border-solid border-[#14234A] p-0 lg:mt-2">
              {era.years.map((y) => (
                <li
                  key={y.year}
                  className="grid grid-cols-[64px_1fr] gap-x-4 border-0 border-b border-solid border-[#E6E9F0] py-4 lg:grid-cols-[160px_1fr] lg:gap-x-6 lg:py-6"
                >
                  <span className="text-[20px] leading-[1.4] font-extrabold tracking-[-0.02em] text-[#F26522] lg:text-[26px] lg:leading-[1.2]">
                    {y.year}
                  </span>
                  <ul className="m-0 flex list-none flex-col gap-1.5 p-0 lg:gap-2">
                    {y.items.map((it) => (
                      <li key={it.m + it.lines[0]} className="flex gap-3 lg:gap-4">
                        <span className="w-6 flex-none text-[14px] leading-[1.7] font-bold text-[#14234A] lg:w-7 lg:text-[16px]">
                          {it.m}
                        </span>
                        <p className="m-0 text-[14px] leading-[1.7] break-keep text-[#333333] lg:text-[16px]">
                          {it.lines.map((ln) => (
                            <span key={ln} className="block">
                              {/* 꺾쇠(< >)가 줄 끝 · 줄 처음에 홀로 남지 않게 옆 글자와 붙임(단어 결합 문자 U+2060) */}
                              {ln.replace(/</g, "<\u2060").replace(/>/g, "\u2060>")}
                            </span>
                          ))}
                        </p>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
