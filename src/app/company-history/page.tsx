import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import CompanyPending from "@/views/Company/CompanyPending";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 연혁`,
};

export default function Page() {
  return <CompanyPending sub="연혁" />;
}
