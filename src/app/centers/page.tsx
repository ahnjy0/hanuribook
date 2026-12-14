import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Centers from "@/views/Centers/Centers";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 센터찾기`,
  "가까운 한우리 센터를 찾아보세요. 지역별 한우리 독서토론논술 센터 위치와 연락처를 확인할 수 있습니다.",
  "/centers/",
);

export default function Page() {
  return <Centers />;
}
