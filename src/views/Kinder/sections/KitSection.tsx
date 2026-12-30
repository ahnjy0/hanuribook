import SectionLabel from "@/components/common/SectionLabel";

export default function KitSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-13 lg:gap-5 lg:pt-24"
      aria-labelledby="k-kit"
    >
      <div className="text-center">
        <SectionLabel>교재 구성</SectionLabel>
        <h2
          className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold lg:text-[34px]"
          id="k-kit"
        >
          매월 바뀌는 필독서와 교재
        </h2>
        <p className="m-0 text-[15px] leading-[1.6] text-[#333333] lg:text-[18px]">
          교과 연계와 최신 평가 유형 반영을 위해
          <br />
          매월 새로운 교재와 엄선된 필독서로 수업합니다.
        </p>
      </div>
      {/* 교재 구성 카드: 회색 카드 하나 안에 교재 세트 이미지 + 항목 목록을 함께 넣음
          - 모바일: 이미지(위) → 목록(아래) / 데스크톱: 이미지(왼쪽) · 목록(오른쪽) */}
      <div className="relative mt-1.5 grid grid-cols-1 gap-5 overflow-hidden rounded-[20px] bg-[#F7F7F8] p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:rounded-[28px] lg:p-10">
        <img
          className="relative block h-auto w-full"
          src="https://cdn.hanuribook.com/img/cover/level1_set.png"
          width={900}
          height={414}
          alt="매월 1세트 교재 구성: 워크북 1권, 필독서 3권, 활동 자료"
          loading="lazy"
        />
        <div className="flex flex-col">
        {/* 장식 캐릭터
            - 모바일: 글자와 겹치지 않도록 목록 아래(order-last) 오른쪽 끝에 따로 배치
            - 데스크톱: 회색 카드 전체의 오른쪽 아래 모서리(카드 안쪽 여백 위)에 absolute — 감싸개에 relative를 두지 않아 기준이 카드가 됨.
              목록보다 오른쪽 · 아래로 비켜 있어 좁은 데스크톱(1024px)에서도 글자를 가리지 않음 */}
        <img
          className="pointer-events-none order-last mt-1 ml-auto block h-20 w-auto select-none lg:absolute lg:right-0 lg:bottom-0 lg:order-none lg:m-0 lg:h-32"
          src="https://cdn.hanuribook.com/img/icon/kinder_cha_01.png"
          width={589}
          height={610}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <ul className="relative m-0 flex list-none flex-col gap-3.5 p-0">
          <li className="flex gap-2.5">
            <span
              className="mt-1.75 h-2 w-2 flex-none rounded-[50%] bg-[#EE6D9F]"
              aria-hidden="true"
            />
            <div>
              <strong className="text-[15px] lg:text-[18px]">워크북 1권</strong>
            </div>
          </li>
          <li className="flex gap-2.5">
            <span
              className="mt-1.75 h-2 w-2 flex-none rounded-[50%] bg-[#EE6D9F]"
              aria-hidden="true"
            />
            <div>
              <strong className="text-[15px] lg:text-[18px]">필독서 3권</strong>
              <p className="mx-0 mt-0.5 mb-0 text-[15px] text-[#555555] lg:text-[16px]">
                옛이야기 1권, 누리과정 연계 그림책 2권
              </p>
            </div>
          </li>
          <li className="flex gap-2.5">
            <span
              className="mt-1.75 h-2 w-2 flex-none rounded-[50%] bg-[#EE6D9F]"
              aria-hidden="true"
            />
            <div>
              <strong className="text-[15px] lg:text-[18px]">활동 자료</strong>
              <p className="mx-0 mt-0.5 mb-0 text-[15px] text-[#555555] lg:text-[16px]">
                활동지 / 붙임 딱지 / 쓰기 부록
              </p>
            </div>
          </li>
          <li className="flex gap-2.5">
            <span
              className="mt-1.75 h-2 w-2 flex-none rounded-[50%] bg-[#EE6D9F]"
              aria-hidden="true"
            />
            <div>
              <strong className="text-[15px] lg:text-[18px]">꿈꾸는 책장</strong>
              <p className="mx-0 mt-0.5 mb-0 text-[15px] text-[#555555] lg:text-[16px]">
                스스로 스티커를 붙이는 독서 기록 보드
              </p>
            </div>
          </li>
          <li className="flex gap-2.5">
            <span
              className="mt-1.75 h-2 w-2 flex-none rounded-[50%] bg-[#EE6D9F]"
              aria-hidden="true"
            />
            <div>
              <strong className="text-[15px] lg:text-[18px]">포트폴리오</strong>
              <p className="mx-0 mt-0.5 mb-0 text-[15px] text-[#555555] lg:text-[16px]">
                아이의 소중한 학습 결과물 보관첩
              </p>
            </div>
          </li>
        </ul>
        </div>
      </div>
    </section>
  );
}
