import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import CompanyHistory from "@/views/Company/CompanyHistory";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 연혁`,
  "대한민국 독서교육을 이끌어 온 한우리열린교육의 발자취, 한우리의 연혁을 소개합니다.",
  "/company-history/",
);

export default function Page() {
  return <CompanyHistory />;
}
