import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Main from "@/views/Main/Main";

export const metadata: Metadata = pageMeta(
  SITE_TITLE,
  "35년 독서교육 전문 브랜드 한우리독서토론논술. 읽기·쓰기·말하기 수업으로 유아부터 고등까지 아이의 문해력과 사고력을 키웁니다.",
  "/",
);

export default function Page() {
  return <Main />;
}
