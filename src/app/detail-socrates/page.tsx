import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Socrates from "@/views/Socrates/Socrates";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 소크라테스`,
  "중등 독서토론논술 소크라테스: 깊이 읽고 토론하며 논리적으로 쓰는 힘을 길러 내신과 고등 학습을 준비합니다.",
  "/detail-socrates/",
);

export default function Page() {
  return (
    <Socrates />
  );
}
