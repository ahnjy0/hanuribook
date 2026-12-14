import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import SpecialDetail from "@/components/templates/SpecialDetail/SpecialDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 소클 고등 통합사회`,
  "예비고·고1 소클 고등 통합사회: 3개월 12차시 과정으로 통합사회 개념과 자료 해석, 내신 및 평가 실전까지 대비합니다.",
  "/special-society/",
);

export default function Page() {
  return <SpecialDetail page="society" />;
}
