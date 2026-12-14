import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Faq from "@/views/Support/Faq";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 자주 묻는 질문`,
  "한우리 수업·프로그램·자녀교육에 대해 자주 묻는 질문과 답변을 모았습니다.",
  "/faq/",
);

export default function Page() {
  return <Faq />;
}
