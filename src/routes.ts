// 화면 이름 → Next.js 라우트 경로
export const PATHS = {
  StyleGuide: "/style-guide",
  Header: "/header",
  BottomNav: "/bottom-nav",
  Footer: "/footer",
  CourseHub: "/course-hub",
  ProgramDetail: "/program-detail",
  Main: "/",
  Program: "/program",
  Kinder: "/kinder",
  Elementary: "/elementary",
  Advanced: "/advanced",
  Middle: "/middle",
  Special: "/special",
  Consult: "/consult",
  Centers: "/centers",
  Teacher: "/teacher",
  TeacherSpecial: "/teacher-special",
  TeacherCourse: "/teacher-course",
  Seminar: "/seminar",
  Franchise: "/franchise",
  Desktop: "/desktop",
  TabletCenters: "/tablet-centers",
  DetailVocab: "/detail-vocab",
  DetailReading: "/detail-reading",
  DetailLogic: "/detail-logic",
  DetailScience: "/detail-science",
  DetailHistory: "/detail-history",
  DetailGeo: "/detail-geo",
  DetailWorld: "/detail-world",
  DetailSocrates: "/detail-socrates",
  DetailLiterature: "/detail-literature",
  // 단기특강 상세(SpecialDetail 템플릿)
  SpecialHangul: "/special-hangul",
  SpecialVocab: "/special-vocab",
  SpecialNonfiction: "/special-nonfiction",
  SpecialHistory: "/special-history",
  SpecialLiterature: "/special-literature",
  SpecialSociety: "/special-society",
  // 회사소개(푸터 '회사소개' → 2뎁스: 사업 영역 · 교육 철학 · 연혁)
  Company: "/company",
  CompanyPhilosophy: "/company-philosophy",
  CompanyHistory: "/company-history",
  // 고객센터(2뎁스: 자주 묻는 질문 · 고객 문의 · 제휴 문의 — 푸터 '고객문의' · '제휴 문의'에서 진입)
  Faq: "/faq",
  Inquiry: "/inquiry",
  Partnership: "/partnership",
} as const;

export type PageName = keyof typeof PATHS;

export const SITE_TITLE = "한우리독서토론논술";
