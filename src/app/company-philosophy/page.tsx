import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import CompanyPhilosophy from "@/views/Company/CompanyPhilosophy";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 교육 철학`,
  "한우리열린교육의 교육 철학: 책을 통해 스스로 생각하고 표현하는 아이로 키우는 한우리의 교육 가치와 방향을 소개합니다.",
  "/company-philosophy/",
);

export default function Page() {
  return <CompanyPhilosophy />;
}
