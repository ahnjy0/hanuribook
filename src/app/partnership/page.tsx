import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Partnership from "@/views/Support/Partnership";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 제휴 문의`,
  "한우리독서토론논술 제휴 문의: 기관·기업 제휴와 협력 제안을 기다립니다.",
  "/partnership/",
);

export default function Page() {
  return <Partnership />;
}
