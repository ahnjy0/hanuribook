import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import CompanyPending from "@/views/Company/CompanyPending";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 교육 철학`,
};

export default function Page() {
  return <CompanyPending sub="교육 철학" />;
}
