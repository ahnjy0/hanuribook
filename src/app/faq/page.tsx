import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import Faq from "@/views/Support/Faq";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 자주 묻는 질문`,
};

export default function Page() {
  return <Faq />;
}
