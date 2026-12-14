import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import ElementaryDetail from "@/views/ElementaryDetail/ElementaryDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 독서리더`,
  "초등 3·4학년 독서리더: 문학·비문학 읽기로 교과 배경지식을 쌓고, 독해와 서술, 토의·토론으로 다양한 독서 경험을 넓힙니다.",
  "/detail-reading/",
);

export default function Page() {
  return <ElementaryDetail program="reading" />;
}