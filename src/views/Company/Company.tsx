import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import TitleSection, { BUILDING_BG } from "./sections/TitleSection";
import ValuesSection from "./sections/ValuesSection";
import OrgSection from "./sections/OrgSection";
import NoticeSection from "./sections/NoticeSection";
import { useCompany } from "./useCompany";

/**
 * 회사소개 > 사업 영역: 한우리선생님 페이지와 같은 레이아웃
 * 히어로(건물 사진 배경 + 흰 글) → 경영 이념 → 한우리 이념 → 조직도 → 감사 의견 → 공고 (하단 고정 바 없음)
 */
export default function Company() {
  const { values, divisions, notices } = useCompany();
  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-pretendard tracking-[-0.03em] text-[#1F1F1F]">
      <Header active="company" sub="사업 영역" crumbs={"회사소개 > 사업 영역"} />
      <main className="flex-[1_0_auto] pb-16 lg:pb-24">
        <TitleSection
          id="co-title"
          title={
            <>
              대한민국 <span className="text-[#D94E0F]">독서교육</span>
              <br />
              <span className="text-[#D94E0F]">대표 브랜드</span> 한우리
            </>
          }
          desc={["한우리는 독서논술 교육 곧 인성, 창의력, 사고력 교육의 중요성을 깨닫고", "독자적인 교육방법을 꾸준히 연구, 개발해 왔습니다."]}
          descMobile={["한우리는 독서논술 교육 곧 인성, 창의력,", "사고력 교육의 중요성을 깨닫고", "독자적인 교육방법을 꾸준히", "연구, 개발해 왔습니다."]}
          bg={BUILDING_BG}
        />
        <ValuesSection values={values} />
        <OrgSection divisions={divisions} />
        <NoticeSection notices={notices} />
      </main>
      <Footer />
    </div>
  );
}
