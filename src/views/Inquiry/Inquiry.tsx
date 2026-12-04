import type { PrivacyDoc } from "@/views/Consult/sections/PrivacyModal";
import SupportShell from "@/views/Support/SupportShell";
import SupportForm, { type SupportField } from "@/views/Support/SupportForm";

/**
 * 고객문의 개인정보 수집 · 이용 동의
 * ※ 수집 항목은 이 문의서의 입력 항목 그대로. 보유 및 이용기간은 받은 문구에 없어 '확인 필요'로 둠 — 실제 문구로 바꿀 것
 */
const PRIVACY: PrivacyDoc = {
  title: "개인정보 수집 및 이용 동의",
  intro: "한우리열린교육은 고객문의 서비스 제공을 위해 아래와 같이 개인정보를 수집·이용합니다. 수집된 개인정보는 고객문의 외 목적으로 사용하지 않습니다.",
  items: [
    { k: "개인정보의 수집·이용목적", v: "고객문의 서비스 제공", em: true },
    { k: "수집하려는 개인정보의 항목", v: "성명, 휴대전화번호, 이메일, 문의 내용" },
    { k: "개인정보의 보유 및 이용기간", v: "확인 필요", em: true },
  ],
  note: "귀하는 고객문의에 필요한 최소한의 개인정보 수집·이용에 동의하지 않을 권리가 있으며, 동의 거부 시 문의 등록이 제한됩니다.",
};

const FIELDS: SupportField[] = [
  { key: "name", label: "성명", type: "text", placeholder: "성명을 입력해 주세요.", autoComplete: "name" },
  { key: "phone", label: "휴대전화번호", type: "tel", placeholder: "- 없이 입력해 주세요.", autoComplete: "tel" },
  { key: "email", label: "이메일", type: "email", placeholder: "이메일을 입력해 주세요.", autoComplete: "email" },
  { key: "content", label: "문의 내용", type: "textarea", placeholder: "궁금한 사항과 소중한 의견을 주시면 담당자가 확인하여 친절하게 답변드리겠습니다." },
];

/** 고객센터 > 고객 문의(푸터 '고객문의'에서도 진입) */
export default function Inquiry() {
  return (
    <SupportShell sub="고객 문의" title="고객문의" desc="궁금한 점이 있으시거나 의견을 주시면 확인하여 답변드리겠습니다.">
      <SupportForm
        id="iq"
        heading="문의 작성"
        groups={[{ legend: "문의자 정보", fields: FIELDS }]}
        privacy={PRIVACY}
        notice="남겨 주신 문의는 담당자가 확인한 뒤 입력하신 연락처 또는 이메일로 답변드립니다."
        submitLabel="등록하기"
        doneTitle="문의가 접수되었습니다"
        doneText="담당자가 확인 후 답변드리겠습니다."
      />
    </SupportShell>
  );
}
