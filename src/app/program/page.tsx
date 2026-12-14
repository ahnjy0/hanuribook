import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Program from "@/views/Program/Program";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 프로그램 소개`,
  "한우리 수업은 어떻게 진행되고, 어떤 선생님이 어디에서 가르칠까요? 학년별 교과 연계 독서토론논술 프로그램과 수업 방식을 소개합니다.",
  "/program/",
);

export default function Page() {
  return <Program />;
}
