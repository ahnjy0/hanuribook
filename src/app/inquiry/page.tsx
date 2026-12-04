import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import Inquiry from "@/views/Inquiry/Inquiry";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 고객문의`,
};

export default function Page() {
  return <Inquiry />;
}
