import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import SpecialDetail from "@/components/templates/SpecialDetail/SpecialDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 별별문학독해 | 교과문학탐독`,
  "문학 집중 특강 별별문학독해(예비 중학생)·교과문학탐독(예비 고등학생): 교과 문학 작품을 깊이 읽고 감상하는 힘을 기릅니다.",
  "/special-literature/",
);

export default function Page() {
  return <SpecialDetail page="literature" />;
}
