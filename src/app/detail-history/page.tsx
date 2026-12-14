import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import AdvancedDetail from "@/views/AdvancedDetail/AdvancedDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 똑똑 한국사`,
  "초등 4학년 한국사 독서 프로그램 똑똑 한국사: 역사 책을 읽고 토론하며 올바른 역사관을 세웁니다.",
  "/detail-history/",
);

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-white">
      <AdvancedDetail program="history" />
    </div>
  );
}
