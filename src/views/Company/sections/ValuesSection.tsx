import Title, { Section } from "@/views/TeacherSpecial/sections/Title";
import { NAVY, NAVY_CARD, type CompanyVals } from "../useCompany";

type Props = Pick<CompanyVals, "values">;

/**
 * 경영 이념 · 한우리 이념: 한우리선생님 페이지와 같은 왼쪽 정렬 제목(타일 아이콘) + 카드 — 색은 한우리 이념 카드와 같은 짙은 남색 계열(NAVY)
 * 경영 이념 카드 3개(모바일 1열 · 태블릿 이상 3열): 남색 이름(Vision 등) → 문구(강조 부분 굵게)
 */
export default function ValuesSection({ values }: Props) {
  return (
    <>
      <Section id="co-value" first>
        <Title id="co-value" icon="start" color={NAVY}>
          경영 이념
        </Title>
        <p className="m-0 text-[15px] leading-[1.7] break-keep text-[#333333] lg:text-[17px]">
          한우리는 올바른 독서교육을 통해 창조적인 인재를 양성하고자 최선의 노력을 다하겠습니다.
        </p>
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3 lg:gap-4">
          {values.map((v) => (
            <li key={v.name} className={`${NAVY_CARD} flex flex-col gap-2 p-5 lg:gap-3 lg:p-7`}>
              <strong className="text-[20px] font-extrabold tracking-[-0.01em] text-[#14234A] lg:text-[24px]">{v.name}</strong>
              <p className="m-0 text-[14px] leading-[1.65] break-keep text-[#444444] lg:text-[17px]">
                {v.lead}
                <br />
                {/* 강조 문구: 주황(남색 카드 위 포인트) */}
                <b className="font-extrabold text-[#E6450F]">{v.em}</b>
                {v.tail}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="co-idea">
        <Title id="co-idea" icon="features" color={NAVY}>
          한우리 이념
        </Title>
        {/* 남색 인용 카드: 히어로와 같은 짙은 남색 바탕 + 큰 따옴표, 가운데 정렬 흰 글자 · 첫 줄은 밝은 주황 강조 */}
        <figure className="relative m-0 overflow-hidden rounded-[20px] bg-[#14234A] px-5 pt-14 pb-9 text-center lg:rounded-[24px] lg:px-10 lg:pt-20 lg:pb-14">
          {/* 장식: 오른쪽 아래 옅은 동그라미 */}
          <span className="pointer-events-none absolute -right-16 -bottom-20 h-56 w-56 rounded-full bg-white/5" aria-hidden="true" />
          <span
            className="absolute top-3 left-1/2 -translate-x-1/2 font-serif text-[64px] leading-none font-bold text-[#FFB27A] lg:top-5 lg:text-[88px]"
            aria-hidden="true"
          >
            “
          </span>
          <blockquote className="relative m-0 text-[15px] leading-[1.85] break-keep text-[#E8ECF5] lg:text-[19px]">
            <b className="mb-1 block text-[17px] leading-[1.5] font-extrabold text-[#FFB27A] lg:mb-2 lg:text-[23px]">
              한우리는 범국민 독서 생활화 운동을 전개하여
            </b>
            도덕적으로 성숙한 교양인을 기르고,
            <br />
            합리적으로 사고하는 민주 시민을 길러,
            <br />
            창조적인 문화 선진국 건설에 이바지 한다.
          </blockquote>
        </figure>
      </Section>
    </>
  );
}
