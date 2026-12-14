import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Advanced from "@/views/Advanced/Advanced";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 초등심화`,
  "초등심화: 과학·역사·지리·세계사 분야의 책을 깊이 읽고 탐구하며 교과서 너머의 배경지식과 융합적 사고력을 키웁니다.",
  "/advanced/",
);

export default function Page() {
  return <Advanced />;
}
