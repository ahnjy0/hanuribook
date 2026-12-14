import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import Teacher from "@/views/Teacher/Teacher";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 한우리선생님`,
  "아이와 마음을 나누는 한우리 선생님. 책 속 생각과 지식을 아이 스스로 다다를 수 있도록 이끄는 한우리 선생님을 소개합니다.",
  "/teacher/",
);

export default function Page() {
  return <Teacher />;
}
