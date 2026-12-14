import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Middle from "@/views/Middle/Middle";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 중고등정규`,
  "중고등정규 독서토론논술: 중등 소크라테스부터 고등 문학까지, 원리 이해부터 수능형 지문까지 단계별로 독해력과 논리적 사고력을 완성합니다.",
  "/middle/",
);

export default function Page() {
  return <Middle />;
}
