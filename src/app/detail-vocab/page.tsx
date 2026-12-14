import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import ElementaryDetail from "@/views/ElementaryDetail/ElementaryDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 어휘리더`,
  "초등 1·2학년 어휘리더: 교과 학습 대비 필수 어휘를 익히고, 듣기·말하기·읽기·쓰기의 기초가 되는 풍부한 어휘력을 기릅니다.",
  "/detail-vocab/",
);

export default function Page() {
  return <ElementaryDetail program="vocab" />;
}