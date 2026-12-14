import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import TeacherCourse from "@/views/TeacherCourse/TeacherCourse";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 지도교사 입문과정`,
  "한우리 지도교사 입문과정: 독서토론논술 지도교사가 되기 위한 입문 교육과정과 신청 방법을 안내합니다.",
  "/teacher-course/",
);

export default function Page() {
  return <TeacherCourse />;
}
