import SectionTitle from "./SectionTitle";

/**
 * 소크라테스 수업 내용: 월 4차시
 * 카드 = 위 연보라 머리 띠('N차시' 배지 + 차시명, 핵심 문구) + 아래 흰 바탕 설명(전체 폭). 모바일 1열, 데스크톱 2열
 */
const ACCENT = "#6A54A6";

// head = 차시 핵심 문구(강조 한 줄), desc = 상세 설명
const LESSONS: { title: string; head: string; desc: string; note?: string }[] = [
  {
    title: "단편소설 독해",
    head: "독해 원리 이해부터 수능 지문까지, 문학 독해 정복!",
    desc: "국내외 대표 단편소설을 읽고, 문학 독해의 원리부터 심화 - 융합까지 체계적으로 익힙니다. 작품을 분석하며 추론적 사고를 키우고 독서 감상문을 작성합니다.",
  },
  {
    title: "IB 독서",
    head: "IB식 지식 탐구와 글쓰기로, 논 · 구술형 평가 훈련!",
    desc: "IB(국제 바칼로레아)를 독서에 접목해 깊이 있는 탐구 학습을 합니다. 탐구 질문에 대한 해답을 찾으며 대안적 사고(문제해결력)를 키우고 논술 실력을 향상합니다.",
  },
  {
    title: "계열 독서",
    head: "다양한 영역의 지식 쌓기로, 비문학 독해와 수행평가 대비!",
    desc: "인문 · 사회 · 과학 영역 도서를 읽고, 비문학 독해의 원리부터 심화 - 융합까지 체계적으로 익힙니다. 책에 담긴 지식 · 정보를 통해 비판적 사고를 키우고 수행평가에 대비합니다.",
  },
  {
    title: "통합사회 토론",
    head: "사회 현상에 대한 통합적 이해로, 발표 · 구술 · 면접 준비!",
    desc: "시사이슈와 관련된 개념과 배경지식을 쌓고 토의 · 토론합니다. 논제(안건)와 쟁점을 통합적 관점으로 해석하는 능력과 논리적 의사소통 능력을 키웁니다.",
    note: "*[3단계 특별 구성] 대입 논 · 구술 선택(7~12월)",
  },
];

export default function ClassSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-13 lg:gap-5 lg:pt-24"
      aria-labelledby="m-class"
    >
      {/* 제목: 과정 안내와 같은 모양(왼쪽 정렬 + 보라 타일 아이콘 — 펼친 책) */}
      <SectionTitle
        id="m-class"
        icon={
          <>
            <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
            <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
          </>
        }
      >
        수업 내용
      </SectionTitle>
      <ol className="mx-0 mt-1.5 mb-0 grid list-none grid-cols-1 gap-2.5 p-0 lg:grid-cols-2 lg:gap-4">
        {LESSONS.map((l, i) => (
          <li
            key={l.title}
            className="flex flex-col overflow-hidden rounded-[18px] border-[1.5px] border-solid border-[#E4DDF3] bg-white lg:rounded-[22px]"
          >
            {/* 위: 연보라 머리 띠 — 'N차시' 배지 + 차시명 한 줄, 아래에 핵심 문구 */}
            <div className="flex flex-col gap-2 bg-[#F3F0FA] px-5 pt-4.5 pb-4 lg:gap-2.5 lg:px-7 lg:pt-6 lg:pb-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex h-7 flex-none items-center rounded-full px-3 text-[13px] font-extrabold whitespace-nowrap text-white lg:h-8 lg:px-3.5 lg:text-[15px]"
                  style={{ background: ACCENT }}
                >
                  {i + 1}차시
                </span>
                <strong className="text-[18px] font-extrabold text-[#1F1F1F] lg:text-[21px]">{l.title}</strong>
              </div>
              <p className="m-0 text-[15px] leading-[1.5] font-bold break-keep lg:text-[17px]" style={{ color: ACCENT }}>
                {l.head}
              </p>
            </div>
            {/* 아래: 흰 바탕 설명(카드 전체 폭) + 보충 안내 */}
            <div className="flex flex-1 flex-col gap-2 px-5 pt-4 pb-5 lg:px-7 lg:pt-5 lg:pb-7">
              <p className="m-0 text-[14px] leading-[1.65] break-keep text-[#333333] lg:text-[16px]">{l.desc}</p>
              {l.note && <p className="m-0 text-[12px] text-[#6B6B6B] lg:text-[13px]">{l.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
