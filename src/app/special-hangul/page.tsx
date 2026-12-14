import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import { pageMeta } from "@/seo";
import SpecialDetail from "@/components/templates/SpecialDetail/SpecialDetail";

export const metadata: Metadata = pageMeta(
  `${SITE_TITLE} - 참깨한글`,
  "5~7세 유아 한글 프로그램 참깨한글: 책을 읽으며 한글을 재미있게 깨치고, 문해력의 기초와 읽고 쓰는 자신감을 길러요.",
  "/special-hangul/",
);

export default function Page() {
  return <SpecialDetail page="hangul" />;
}
