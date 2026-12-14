import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Kinder from "@/views/Kinder/Kinder";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 유아정규`,
  "유아정규 꿈꾸는 새싹: 누리과정·초등교과와 연계한 그림책 독서로 듣기와 표현, 놀이와 상상 속에서 독서 습관과 초등 학업 준비를 시작합니다.",
  "/kinder/",
);

export default function Page() {
  return <Kinder />;
}
