import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import CompanyPhilosophy from "@/views/Company/CompanyPhilosophy";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 교육 철학`,
};

export default function Page() {
  return <CompanyPhilosophy />;
}
