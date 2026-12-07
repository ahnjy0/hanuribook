/**
 * 히어로: 한우리선생님 · 교사특별반 · 지도교사 입문과정 히어로와 같은 모양
 * 연한 살구색 배경 + 아래 둥근 모서리, 글(제목 → 설명 → 강조 문구) · 사진(노트북으로 온라인 설명회에 참여하는 모습)
 * 모션: 제목 → 설명 → 강조 문구 → 사진 순서로 아래에서 떠오름(150ms 간격, 동작 줄이기 설정이면 없음)
 * 모바일: 글(왼쪽 정렬) → 사진 위아래 / 데스크톱: 글(왼쪽 정렬) · 사진(오른쪽) 1:1, 위 맞춤
 */
export default function HeroSection() {
  return (
    <section className="rounded-t-none rounded-b-[32px] bg-[#FFEDE0] px-0 pt-9 pb-10 lg:pt-14 lg:pb-16" aria-labelledby="se-h">
      <div className="mx-auto my-0 box-border grid max-w-[1200px] grid-cols-1 items-start gap-5 px-5 lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col items-start gap-3 text-left lg:gap-4">
          <h1 className="m-0 animate-card-rise motion-reduce:animate-none text-[26px] leading-[1.35] font-extrabold break-keep text-[#1F1F1F] lg:text-[38px]" id="se-h">
            한우리 지도교사의
            <br />
            <span className="text-[#D94E0F]">모든 것</span>을 알려드립니다!
          </h1>
          <p className="m-0 animate-card-rise [animation-delay:150ms] motion-reduce:animate-none text-[14px] leading-[1.8] break-keep text-[#333333] lg:text-[17px]">
            한우리 지도교사는 어떤 준비를 하고, 어떻게 수업하며, 어떤 방식으로 활동할까요? 교사 활동 전 준비 사항부터 수업 형태와 활동 방법까지, 지도교사 활동에 궁금했던 모든 것을 온라인 실시간 설명회에서 자세히 안내해 드립니다.
          </p>
          {/* 강조 문구: 다른 한우리선생님 히어로와 같은 굵은 글, 뒷줄은 주황 */}
          <p className="m-0 animate-card-rise [animation-delay:300ms] motion-reduce:animate-none text-[16px] leading-[1.6] font-extrabold break-keep text-[#1F1F1F] lg:text-[21px]">
            집에서 편하게 Zoom으로 참여하고,
            <br />
            <span className="text-[#D94E0F]">참가자 혜택까지 받아 가세요!</span>
          </p>
        </div>
        {/* 사진: 원본 비율(3:2) 틀 안에서 인물(노트북 앞 여성) 쪽을 중심으로 1.6배 확대 — 커튼 · 소파 등 주변은 잘림 */}
        <div className="aspect-[3/2] w-full animate-card-rise overflow-hidden rounded-[20px] [animation-delay:450ms] motion-reduce:animate-none lg:rounded-[24px]">
          <img
            className="block h-full w-full origin-[61%_52%] scale-[1.6] object-cover"
            src="https://cdn.hanuribook.com/img/hanuribook/teacher_03.jpg"
            width={1024}
            height={683}
            alt="노트북으로 온라인 설명회에 참여하고 있는 예비 지도교사"
          />
        </div>
      </div>
    </section>
  );
}
