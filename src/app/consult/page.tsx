import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Consult from "@/views/Consult/Consult";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 수업상담`,
  "우리 아이에게 맞는 한우리 수업, 무료 상담으로 시작하세요. 독서력 진단부터 선생님 배정까지 상담은 무료입니다.",
  "/consult/",
);

export default function Page() {
  return <Consult />;
}
