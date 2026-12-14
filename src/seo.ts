import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";

/**
 * 검색·공유 미리보기(SEO, Open Graph) 공통 설정
 * - SITE_URL: 사이트 주소. 정식 도메인으로 옮기면 환경변수 NEXT_PUBLIC_SITE_URL 로 바꾸거나 기본값을 수정
 * - OG_IMAGE: 카카오톡·페이스북 등에 링크를 공유할 때 보이는 썸네일(권장 1200×630)
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ahnjy0.github.io/hanuribook/";

export const SITE_DESCRIPTION =
  "35년 독서교육 전문 브랜드 한우리독서토론논술. 읽기·쓰기·말하기 수업으로 유아부터 고등까지 아이의 문해력과 사고력을 키웁니다.";

export const OG_IMAGE = {
  url: "https://cdn.hanuribook.com/img/hanuribook/kv_study.png",
  width: 1247,
  height: 661,
  alt: SITE_TITLE,
};

/**
 * 페이지별 메타 정보: 타이틀 + 설명 + 공유 미리보기(Open Graph · 트위터 카드)
 * Next.js 는 openGraph 를 페이지 단위로 통째로 덮어쓰므로 페이지마다 이 함수로 함께 만들어 줌
 * @param path 페이지 경로(예: "/kinder/"). 사이트 주소(SITE_URL) 뒤에 붙음. 생략하면 대표 주소(canonical)를 넣지 않음
 */
export function pageMeta(title: string, description: string, path?: string): Metadata {
  return {
    title,
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_TITLE,
      ...(path ? { url: path } : {}),
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
