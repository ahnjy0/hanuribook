import SectionLabel from "@/components/common/SectionLabel";
import type { ElementaryCourse } from "../elementaryData";

export default function ClassSection({ d }: { d: ElementaryCourse }) {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-13 lg:gap-5 lg:pt-24"
      aria-labelledby="v-class"
    >
      <div className="text-center">
        <SectionLabel color={d.accent} bg={d.soft}>
          수업 내용
        </SectionLabel>
        <h2 className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold break-keep lg:text-[34px]" id="v-class">
          {d.classTitle}
        </h2>
        <p className="m-0 text-[15px] leading-[1.6] break-keep text-[#333333] lg:text-[18px]">
          {d.classDesc[0]}
          <br />
          {d.classDesc[1]}
        </p>
      </div>
      {/* 차시 카드(중등 소크라테스 수업 내용 카드와 같은 모양, 과정 강조색):
          위 연한 머리 띠(과정 연한 색 — 'N차시' 배지 + 차시명) + 아래 흰 바탕 설명. 모바일 1열 / 데스크톱 2열 */}
      <ol className="mx-0 mt-1.5 mb-0 grid list-none grid-cols-1 gap-2.5 p-0 text-left lg:grid-cols-2 lg:gap-4">
        {d.lessons.map((l, i) => (
          <li
            key={l.title}
            className="flex flex-col overflow-hidden rounded-[18px] border-[1.5px] border-solid bg-white lg:rounded-[22px]"
            // 테두리: 강조색을 25% 정도 투명하게(#RRGGBB + 40)
            style={{ borderColor: `${d.accent}40` }}
          >
            <div className="flex items-center gap-2.5 px-5 pt-4.5 pb-4 lg:px-7 lg:pt-6 lg:pb-5" style={{ background: d.soft }}>
              <span
                className="inline-flex h-7 flex-none items-center rounded-full px-3 text-[15px] font-extrabold whitespace-nowrap text-white lg:h-8 lg:px-3.5 lg:text-[15px]"
                style={{ background: d.accent }}
              >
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
