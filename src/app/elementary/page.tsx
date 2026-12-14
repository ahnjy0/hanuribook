import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Elementary from "@/views/Elementary/Elementary";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 초등정규`,
  "초등정규 독서토론논술: 학년별 발달 단계에 맞춘 필독서와 교재로 어휘력부터 논리적 사고력까지 단계적으로 키웁니다.",
  "/elementary/",
);

export default function Page() {
  return <Elementary />;
}
