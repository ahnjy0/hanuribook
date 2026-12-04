import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import CompanyHistory from "@/views/Company/CompanyHistory";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 연혁`,
};

export default function Page() {
  return <CompanyHistory />;
}
