import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Inquiry from "@/views/Inquiry/Inquiry";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 고객문의`,
  "한우리독서토론논술 고객문의: 수업, 교재, 서비스 이용에 관한 문의를 남겨 주시면 빠르게 답변해 드립니다.",
  "/inquiry/",
);

export default function Page() {
  return <Inquiry />;
}
