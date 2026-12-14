import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import AdvancedDetail from "@/views/AdvancedDetail/AdvancedDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 세계사`,
  "초등 6학년 세계사 독서 프로그램: 세계사의 흐름을 책으로 읽고 토론하며 역사적 사고력과 배경지식을 키웁니다.",
  "/detail-world/",
);

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-white">
      <AdvancedDetail program="world" />
    </div>
  );
}
