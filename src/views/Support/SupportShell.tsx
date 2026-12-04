import type { ReactNode } from "react";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";

/**
 * 고객센터(자주 묻는 질문 · 고객 문의 · 제휴 문의) 공통 틀: 수업상담 페이지와 같은 구성
 * 헤더(2뎁스: 고객센터 메뉴) → 타이틀 영역(흰 바탕, 왼쪽 정렬 큰 제목 + 설명) → 본문(옅은 회색 #F5F5F7, 위 20px · 아래 40px 여백) → 푸터
 * 하단 고정 바 없음
 */
export default function SupportShell({
  sub,
  title,
  desc,
  children,
  gray = false,
}: {
  sub: "자주 묻는 질문" | "고객 문의" | "제휴 문의";
  title: string;
  desc?: ReactNode;
  children: ReactNode;
  /** 본문 상하 여백을 프로그램 FAQ 섹션과 같게(48px / 데스크톱 80px) — 자주 묻는 질문 */
  gray?: boolean;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-pretendard tracking-[-0.02em] text-[#1F1F1F]">
      <Header active="support" sub={sub} crumbs={`고객센터 > ${sub}`} />
      {/* 본문 바탕: 고객센터 모든 페이지 프로그램 FAQ 섹션과 같은 옅은 회색 */}
      <main className="flex-[1_0_auto] bg-[#F5F5F7]">
        <section className="bg-white" aria-labelledby="sp-title">
          <div className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3 px-5 pt-8 pb-6">
            <h1 className="m-0 text-[28px] leading-[1.35] font-extrabold break-keep lg:text-[36px]" id="sp-title">
              {title}
            </h1>
            {desc && <div className="m-0 text-[15px] leading-[1.6] break-keep text-[#333333]">{desc}</div>}
          </div>
        </section>
        <div className={`mx-auto my-0 box-border max-w-[1200px] px-5 ${gray ? "py-12 lg:py-20" : "pt-5 pb-10"}`}>{children}</div>
      </main>
      <Footer />
    </div>
  );
}
