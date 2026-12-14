import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import AdvancedDetail from "@/views/AdvancedDetail/AdvancedDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 세계 문화 · 지리`,
  "초등 5학년 세계 문화·지리 독서 프로그램: 세계 여러 나라의 문화와 지리를 책으로 탐구하며 넓은 시야와 배경지식을 키웁니다.",
  "/detail-geo/",
);

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-white">
      <AdvancedDetail program="geo" />
    </div>
  );
}
