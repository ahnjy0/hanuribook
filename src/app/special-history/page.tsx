import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import SpecialDetail from "@/components/templates/SpecialDetail/SpecialDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 한국사봄 | 한국사람`,
  "한국사 집중 특강 한국사봄(초등 5~6학년)·한국사람(중학생): 한국사의 흐름을 책으로 깊이 읽고 정리합니다.",
  "/special-history/",
);

export default function Page() {
  return <SpecialDetail page="history" />;
}
