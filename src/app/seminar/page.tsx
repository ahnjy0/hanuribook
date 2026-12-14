import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Seminar from "@/views/Seminar/Seminar";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 온라인설명회`,
  "한우리 지도교사 온라인 설명회: 한우리 선생님의 활동과 지원 제도를 온라인으로 편하게 알아보고 신청하세요.",
  "/seminar/",
);

export default function Page() {
  return <Seminar />;
}
