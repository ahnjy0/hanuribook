import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Special from "@/views/Special/Special";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 단기특강`,
  "짧고 굵게, 필요한 역량만 단기특강: 방학·학기 중 4~12주 과정으로 한글, 어휘, 독해, 역사, 문학, 통합사회를 집중적으로 완성합니다.",
  "/special/",
);

export default function Page() {
  return <Special />;
}
