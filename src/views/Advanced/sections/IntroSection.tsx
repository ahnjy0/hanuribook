export default function IntroSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-2 px-5 pt-7 lg:gap-3 lg:pt-16"
      aria-labelledby="a-h"
    >
      <h1 className="m-0 text-[28px] leading-[1.35] font-extrabold lg:text-[36px]" id="a-h">
        {/* 핵심어 포인트 칼라: 단기특강 전체 타이틀과 같은 스타일 */}
        {"맞춤형 "}
        <span className="text-[#D94E0F]">통합 사회 학습</span>
        에
        <br />
        체계적 독서토론논술까지!
      </h1>
      <p className="m-0 text-[15px] leading-[1.7] text-[#333333]">
        과학·역사·지리 분야의 책을 깊이 읽고 탐구하며, 교과서 너머의 배경지식과 융합적 사고력을 키웁니다.
      </p>
    </section>
  );
}
