import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import ElementaryDetail from "@/views/ElementaryDetail/ElementaryDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 논리리더`,
  "초등 5·6학년 논리리더: 근거로 설득하는 토론과 서술형 글쓰기로 논리적 사고력을 완성하고 중학교 과정을 준비합니다.",
  "/detail-logic/",
);

export default function Page() {
  return <ElementaryDetail program="logic" />;
}