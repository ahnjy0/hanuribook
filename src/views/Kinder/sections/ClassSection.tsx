import CharacterDeco from "./CharacterDeco";
import SectionLabel from "@/components/common/SectionLabel";

// 월 4차시 수업: 차시명 + 한 줄 설명
const LESSONS = [
  { title: "그림책 하나", desc: "주제와 관련된 문학 그림책을 읽고 독해력과 창의적 사고를 기릅니다." },
  { title: "그림책 둘", desc: "주제와 관련된 정보 그림책을 읽고 배경지식을 확장합니다." },
  { title: "튼튼 고전 놀이터", desc: "우리나라와 세계의 옛이야기를 읽으며 교과 학습의 기초를 다집니다." },
  { title: "말과 글 놀이터", desc: "다양한 어휘를 주제별로 익혀 읽기, 쓰기의 기초를 다집니다." },
];

export default function ClassSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-13 lg:gap-5 lg:pt-24"
      aria-labelledby="k-class"
    >
      <div className="relative pt-16 text-center lg:py-6">
        <CharacterDeco n={2} side="left" />
        <SectionLabel>수업 내용</SectionLabel>
        <h2 className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold lg:text-[34px]" id="k-class">
          듣기와 표현, 놀이와 상상
        </h2>
        <p className="m-0 text-[15px] leading-[1.6] text-[#333333] lg:text-[18px]">
          그림책 깊이 읽기, 언어 활동, 인성 교육 활동, 듣기 활동,
          <br />
          주제 통합 활동을 체계적으로 진행합니다.
        </p>
      </div>
      {/* 차시 카드(세로형 번호 카드 — 초등정규 상세와 같은 모양, 유아정규 분홍):
          흰 바탕 + 연분홍 테두리, 위쪽 큰 번호 '1'과 '차시' → 짧은 구분선 → 제목 → 설명. 모바일 2열 / 태블릿 이상 4열 */}
      <ol className="mx-0 mt-1.5 mb-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-4 lg:gap-4">
        {LESSONS.map((l, i) => (
          <li
            key={l.title}
            className="flex flex-col gap-2.5 rounded-[20px] border-[1.5px] border-solid border-[#F3C3D7] bg-white p-4 text-left lg:gap-3 lg:rounded-[24px] lg:p-6"
          >
            <span className="flex items-baseline gap-1.5 text-[#D63F7C]">
              <span className="text-[30px] leading-none font-extrabold tracking-[-0.03em] lg:text-[40px]">{i + 1}</span>
              <span className="text-[15px] font-bold lg:text-[15px]">차시</span>
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[#D63F7C]" aria-hidden="true" />
            <strong className="text-[16px] break-keep text-[#1F1F1F] lg:text-[19px]">{l.title}</strong>
            <span className="text-[15px] leading-[1.55] break-keep text-[#333333] lg:text-[15px]">{l.desc}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
