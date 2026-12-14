import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import TeacherSpecial from "@/views/TeacherSpecial/TeacherSpecial";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 교사특별반`,
  "한우리 교사특별반: 독서지도사로서 한우리 선생님이 되는 과정과 교육·마케팅·수업 지원 혜택을 안내합니다.",
  "/teacher-special/",
);

export default function Page() {
  return <TeacherSpecial />;
}
