import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Franchise from "@/views/Franchise/Franchise";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 센터모집`,
  "한우리 센터 개설 안내: 독서교육 대표 브랜드 한우리와 함께할 센터를 모집합니다. 개설 유형별 비용과 지원 내용을 확인하세요.",
  "/franchise/",
);

export default function Page() {
  return <Franchise />;
}
