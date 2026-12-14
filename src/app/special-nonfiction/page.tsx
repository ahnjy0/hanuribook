import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import SpecialDetail from "@/components/templates/SpecialDetail/SpecialDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 똑독해`,
  "초등 4~6학년 비문학 독해 프로그램 똑독해: 3개월(12차시) 동안 사회·과학·경제 비문학 지문의 독해 원리를 익힙니다.",
  "/special-nonfiction/",
);

export default function Page() {
  return <SpecialDetail page="nonfiction" />;
}
