import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import AdvancedDetail from "@/views/AdvancedDetail/AdvancedDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 과학탐탐`,
  "초등 3학년 과학 독서 프로그램 과학탐탐: 과학 책을 깊이 읽고 탐구하며 과학 기초 탐구 역량과 글쓰기 능력을 기릅니다.",
  "/detail-science/",
);

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-white">
      <AdvancedDetail program="science" />
    </div>
  );
}
