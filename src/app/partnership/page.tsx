import type { Metadata } from "next";
import { SITE_TITLE } from "@/routes";
import Partnership from "@/views/Support/Partnership";

export const metadata: Metadata = {
  title: `${SITE_TITLE} - 제휴 문의`,
};

export default function Page() {
  return <Partnership />;
}
