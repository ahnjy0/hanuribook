import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import SpecialDetail from "@/components/templates/SpecialDetail/SpecialDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 다다어휘`,
  "초등 2~4학년 어휘력 향상 프로그램 다다어휘: 2개월(8차시) 동안 교과서 필수 어휘를 집중 학습해 교과 이해력과 표현력을 키웁니다.",
  "/special-vocab/",
);

export default function Page() {
  return <SpecialDetail page="vocab" />;
}
