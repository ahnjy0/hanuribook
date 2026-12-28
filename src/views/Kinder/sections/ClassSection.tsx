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
      {/* 차시 카드(중등 소크라테스 수업 내용 카드와 같은 모양, 유아정규 분홍):
          위 연분홍 머리 띠('N차시' 배지 + 차시명) + 아래 흰 바탕 설명. 모바일 1열 / 데스크톱 2열 */}
      <ol className="mx-0 mt-1.5 mb-0 grid list-none grid-cols-1 gap-2.5 p-0 text-left lg:grid-cols-2 lg:gap-4">
        {LESSONS.map((l, i) => (
          <li
            key={l.title}
            className="flex flex-col overflow-hidden rounded-[18px] border-[1.5px] border-solid border-[#F3C3D7] bg-white lg:rounded-[22px]"
          >
            <div className="flex items-center gap-2.5 bg-[#FDEEF4] px-5 pt-4.5 pb-4 lg:px-7 lg:pt-6 lg:pb-5">
              <span className="inline-flex h-7 flex-none items-center rounded-full bg-[#D63F7C] px-3 text-[15px] font-extrabold whitespace-nowrap text-white lg:h-8 lg:px-3.5 lg:text-[15px]">
                {i + 1}차시
              </span>
              <strong className="text-[18px] font-extrabold break-keep text-[#1F1F1F] lg:text-[21px]">{l.title}</strong>
            </div>
            <div className="flex flex-1 flex-col px-5 pt-4 pb-5 lg:px-7 lg:pt-5 lg:pb-7">
              <p className="m-0 text-[15px] leading-[1.65] break-keep text-[#333333] lg:text-[16px]">{l.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
