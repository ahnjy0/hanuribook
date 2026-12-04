import type { PrivacyDoc } from "@/views/Consult/sections/PrivacyModal";
import SupportShell from "./SupportShell";
import SupportForm, { type SupportField } from "./SupportForm";

/**
 * 제휴 문의 개인정보 수집 · 이용 동의
 * ※ 받은 이미지에서 수집·이용목적 · 보유기간 부분이 잘려 있어 '확인 필요'로 둠 — 실제 문구로 바꿀 것
 *   수집 항목은 이 문의서의 입력 항목 그대로
 */
const PRIVACY: PrivacyDoc = {
  title: "개인정보 수집 및 이용 동의",
  intro: "한우리열린교육은 제휴를 희망하는 기업 및 개인을 대상으로 아래와 같이 개인정보를 수집·이용합니다. 수집된 개인정보는 제휴문의 외 목적으로 사용하지 않습니다.",
  items: [
    { k: "개인정보의 수집·이용목적", v: "확인 필요", em: true },
    { k: "수집하려는 개인정보의 항목", v: "담당자명, 회사명, 휴대전화번호, 이메일, 제휴 분야, 제안 내용" },
    { k: "개인정보의 보유 및 이용기간", v: "확인 필요", em: true },
  ],
  note: "귀하는 제휴문의에 필요한 최소한의 개인정보 수집·이용에 동의하지 않을 권리가 있으며, 동의 거부 시 문의 등록이 제한됩니다.",
};

/** 입력 카드 2개(수업상담 신청서처럼 데스크톱에서 가로 배치): 담당자 정보 · 제휴 내용 */
const GROUPS: { legend: string; fields: SupportField[] }[] = [
  {
    legend: "담당자 정보",
    fields: [
      { key: "name", label: "담당자명", type: "text", placeholder: "담당자명을 입력해 주세요.", autoComplete: "name" },
      { key: "company", label: "회사명", type: "text", placeholder: "회사명을 입력해 주세요.", autoComplete: "organization" },
      { key: "phone", label: "휴대전화번호", type: "tel", placeholder: "- 없이 입력해 주세요.", autoComplete: "tel" },
      { key: "email", label: "이메일", type: "email", placeholder: "이메일을 입력해 주세요.", autoComplete: "email" },
    ],
  },
  {
    legend: "제휴 내용",
    fields: [
      // 제휴 분야: 둘 중 하나 선택
      { key: "field", label: "제휴 분야", type: "choice", options: ["홍보 및 마케팅 제휴", "신규 사업, 서비스 및 콘텐츠 제휴"] },
      { key: "content", label: "제안 내용", type: "textarea", placeholder: "검토 완료 후, 진행 가능 건에 대하여 회신 드리겠습니다." },
    ],
  },
];

/** 고객센터 > 제휴 문의(푸터 '제휴 문의'에서도 진입): 안내 → 제휴 제안서(고객 문의와 같은 문의서 + 제휴 분야 선택 버튼) */
export default function Partnership() {
  return (
    <SupportShell sub="제휴 문의" title="제휴문의" desc="제휴를 원하는 기업체의 다양한 제안을 받고 있습니다.">
      <SupportForm
        id="pt"
        heading="제휴 제안"
        groups={GROUPS}
        privacy={PRIVACY}
        notice="제안해 주신 내용은 검토 완료 후, 진행 가능 건에 대하여 회신 드리겠습니다."
        submitLabel="등록하기"
        doneTitle="제휴 제안이 접수되었습니다"
        doneText="검토 완료 후, 진행 가능 건에 대하여 회신 드리겠습니다."
      />
    </SupportShell>
  );
}
