import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import { CARD, Section } from "@/views/TeacherSpecial/sections/Title";
import TitleSection from "./sections/TitleSection";

/** 회사소개 > 교육 철학 · 연혁: 한우리선생님과 같은 레이아웃(히어로 + 섹션), 내용을 받기 전까지 '준비 중' 안내 */
export default function CompanyPending({ sub }: { sub: "교육 철학" | "연혁" }) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-pretendard tracking-[-0.03em] text-[#1F1F1F]">
      <Header active="company" sub={sub} crumbs={`회사소개 > ${sub}`} />
      <main className="flex-[1_0_auto] pb-16 lg:pb-24">
        <TitleSection id="co-title" title={sub} />
        <Section id="co-title" first>
          <p className={`${CARD} m-0 px-5 py-14 text-center text-[15px] leading-[1.7] text-[#555555] lg:py-20 lg:text-[17px]`}>
            {sub} 내용을 준비하고 있습니다.
          </p>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
