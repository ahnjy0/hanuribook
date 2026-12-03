import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import Company from "@/views/Company/Company";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 사업 영역`,
};

export default function Page() {
  return <Company />;
}
