/** 회사소개 > 사업 영역 페이지 데이터 */

/**
 * 사업 영역 본문 색: 한우리 이념 카드와 같은 짙은 남색 계열
 * NAVY = 주요 색(제목 타일 · 강조 글자 · 버튼), NAVY_2 = 보조(사장 · 부사장), CARD = 연한 남색 카드
 */
export const NAVY = "#14234A";
export const NAVY_2 = "#2B3F73";
export const NAVY_CARD = "rounded-[18px] border border-solid border-[#DDE2EE] bg-[#F2F4F9]";

// 경영 이념: Vision · Mission · Shared Value — lead(보통 글자) + em(굵은 강조) + tail(보통 글자)
const VALUES = [
  { name: "Vision", lead: "2030 세계에서 가장 존경 받는", em: "독서문화 창조기업", tail: "이 된다" },
  { name: "Mission", lead: "독서로 지성과 인성을 갖춘", em: "창조적 문화인재", tail: "를 육성한다" },
  { name: "Shared Value", lead: "책과 더불어 가꾸는", em: "정직 · 열정 · 소통의 일터", tail: "" },
];

// 조직도: 사장 아래 3개 본부(왼쪽 3칸) + 부사장 아래 경영지원실(오른쪽 1칸)
const DIVISIONS = [
  { name: "교육사업본부", teams: ["교육사업1팀", "교육사업2팀", "교육사업3팀", "교육사업4팀", "사업지원팀", "교육팀"] },
  { name: "미래교육연구소", teams: ["연구개발1팀", "연구개발2팀", "연구개발3팀", "연구개발4팀", "디자인팀"] },
  { name: "전략기획본부", teams: ["IT팀", "기획팀", "홍보마케팅팀"] },
  { name: "경영지원실", teams: ["경영지원팀", "도서매입팀", "교재제작팀"] },
];

// 공고: 제목 + (있으면) 공고일자, 다운로드 파일은 받으면 href 에 연결(지금은 자리표시 "#")
const NOTICES = [
  { title: "주주확정 기준일 및 주주명부 폐쇄기간 설정공고", date: "", href: "#" },
  { title: "임시주주총회 소집통지서", date: "", href: "#" },
  { title: "합병에 따른 채권자 이의 제출 및 주권제출 공고", date: "2020.12.23", href: "#" },
  { title: "합병에 따른 개인정보 이전 안내", date: "2020.12.23", href: "#" },
];

export function useCompany() {
  return { values: VALUES, divisions: DIVISIONS, notices: NOTICES };
}

export type CompanyVals = ReturnType<typeof useCompany>;
