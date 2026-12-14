import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import AppShell from "@/components/common/AppShell";
import { SITE_TITLE } from "@/routes";
import { SITE_DESCRIPTION, SITE_URL, pageMeta } from "@/seo";
import "@/styles/globals.css";

// 기본 메타 정보(페이지에서 따로 정하지 않으면 사용). 공유 미리보기 상대 경로는 SITE_URL 기준으로 완성됨
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta(SITE_TITLE, SITE_DESCRIPTION),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard 가변 폰트(한글 전체) — 동적 서브셋이라 화면에 쓰인 글자 묶음만 내려받음 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
