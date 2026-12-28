import Header from "@/components/common/Header/Header";
import HeroSection from "./sections/HeroSection";
import ReasonsSection from "./sections/ReasonsSection";
import StepsSection from "./sections/StepsSection";
import PromiseSection from "./sections/PromiseSection";
import ApplySection from "./sections/ApplySection";
import FaqSection from "./sections/FaqSection";
import Footer from "@/components/common/Footer/Footer";
import BottomNav from "@/components/common/BottomNav/BottomNav";

/**
 * 교사특별반: 히어로(한우리 지도교사 소개 + 사진) → 한우리에서 시작해야 하는 이유 7가지 → 되는 방법(단계) → 약속 → 상담 신청서 → FAQ
 */
export default function TeacherSpecial() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-pretendard tracking-[-0.02em] text-[#1F1F1F]">
      <Header active="teacher" sub="교사특별반" crumbs={"한우리선생님 > 교사특별반"} />
      <main className="flex-[1_0_auto]">
        <HeroSection />
        <ReasonsSection />
        <StepsSection />
        <PromiseSection />
        <ApplySection />
        <FaqSection />
      </main>
      <Footer />
      {/* 하단 고정 배너: 센터모집과 같은 BottomNav — 센터찾기 없이 '교사특별반 상담 신청' 버튼 하나, 누르면 상담 신청서로 이동 */}
      <div className="sticky bottom-0 z-20">
        <BottomNav label="교사특별반 상담 신청" ctaHref="#ts-apply" ctaOnly />
      </div>
    </div>
  );
}
