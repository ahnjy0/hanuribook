import Title, { CARD, Section } from "@/views/TeacherSpecial/sections/Title";
import type { CompanyVals } from "../useCompany";

type Props = Pick<CompanyVals, "values">;

/**
 * 경영 이념 · 한우리 이념: 한우리선생님 페이지와 같은 왼쪽 정렬 제목(주황 타일 아이콘) + 연한 살구색 카드
 * 경영 이념 카드 3개(모바일 1열 · 태블릿 이상 3열): 주황 이름(Vision 등) → 문구(강조 부분 굵게)
 */
export default function ValuesSection({ values }: Props) {
  return (
    <>
      <Section id="co-value" first>
        <Title id="co-value" icon="start">
          경영 이념
        </Title>
        <p className="m-0 text-[15px] leading-[1.7] break-keep text-[#333333] lg:text-[17px]">
          한우리는 올바른 독서교육을 통해 창조적인 인재를 양성하고자 최선의 노력을 다하겠습니다.
        </p>
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3 lg:gap-4">
          {values.map((v) => (
            <li key={v.name} className={`${CARD} flex flex-col gap-2 p-5 lg:gap-3 lg:p-7`}>
              <strong className="text-[20px] font-extrabold tracking-[-0.01em] text-[#D94E0F] lg:text-[24px]">{v.name}</strong>
              <p className="m-0 text-[14px] leading-[1.65] break-keep text-[#444444] lg:text-[17px]">
                {v.lead}
                <br />
                <b className="font-extrabold text-[#1F1F1F]">{v.em}</b>
                {v.tail}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="co-idea">
        <Title id="co-idea" icon="features">
          한우리 이념
        </Title>
        <p className={`${CARD} m-0 p-5 text-[15px] leading-[1.8] break-keep text-[#333333] lg:p-8 lg:text-[18px]`}>
          <b className="font-extrabold text-[#1F1F1F]">한우리는 범국민 독서 생활화 운동을 전개하여</b>
          <br />
          도덕적으로 성숙한 교양인을 기르고,
          <br />
          합리적으로 사고하는 민주 시민을 길러,
          <br />
          창조적인 문화 선진국 건설에 이바지 한다.
        </p>
      </Section>
    </>
  );
}
