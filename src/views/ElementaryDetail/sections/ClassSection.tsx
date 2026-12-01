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
        <h2 className="mx-0 my-1.5 text-[24px] font-extrabold break-keep lg:text-[34px]" id="v-class">
          {d.classTitle}
        </h2>
        <p className="m-0 text-[14px] leading-[1.6] break-keep text-[#333333] lg:text-[18px]">
          {d.classDesc[0]}
          <br />
          {d.classDesc[1]}
        </p>
      </div>
      {/* 차시 카드(세로형 번호 카드): 흰 바탕 + 연한 테두리, 위쪽에 큰 번호 '01'과 '차시', 아래 제목·설명
          모바일 2열 / 태블릿·데스크톱 4열 */}
      <ol className="mx-0 mt-1.5 mb-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-4 lg:gap-4">
        {d.lessons.map((l, i) => (
          <li
            key={l.title}
            className="flex flex-col gap-2.5 rounded-[20px] border-[1.5px] border-solid bg-white p-4 text-left lg:gap-3 lg:rounded-[24px] lg:p-6"
            // 테두리: 강조색을 25% 정도 투명하게(#RRGGBB + 40)
            style={{ borderColor: `${d.accent}40` }}
          >
            <span className="flex items-baseline gap-1.5" style={{ color: d.accent }}>
              <span className="text-[30px] leading-none font-extrabold tracking-[-0.03em] lg:text-[40px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[13px] font-bold lg:text-[15px]">차시</span>
            </span>
            {/* 번호와 제목 사이 짧은 구분선 */}
            <span className="h-[2px] w-6 rounded-full" style={{ background: d.accent }} aria-hidden="true" />
            <strong className="text-[16px] break-keep text-[#1F1F1F] lg:text-[19px]">{l.title}</strong>
            <span className="text-[13px] leading-[1.55] break-keep text-[#333333] lg:text-[15px]">{l.desc}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
