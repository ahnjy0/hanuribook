import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Literature from "@/views/Literature/Literature";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 소클 고등 문학`,
  "소클 고등 문학: 고등 문학 작품을 깊이 읽고 분석하며 내신과 수능 문학을 함께 대비합니다.",
  "/detail-literature/",
);

export default function Page() {
  return <Literature />;
}
