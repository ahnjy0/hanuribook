import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Company from "@/views/Company/Company";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 사업 영역`,
  "대한민국 독서교육 대표 브랜드 한우리. 독서논술 교육 곧 인성, 창의력, 사고력 교육이라는 믿음으로 걸어온 한우리의 사업 영역을 소개합니다.",
  "/company/",
);

export default function Page() {
  return <Company />;
}
