import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import Title, { Section } from "@/views/TeacherSpecial/sections/Title";
import TitleSection, { type HeroBg } from "./sections/TitleSection";
import { NAVY } from "./useCompany";

/**
 * 아이 사진 배경: 책장 앞에서 책을 꺼내는 아이(아이는 오른쪽, 알록달록한 책장은 왼쪽)
 * 얼굴이 나오지 않게: 사진을 히어로 높이의 150%(모바일은 더 작게 120%)로 깔고 위쪽에 맞춤 → 책장 + 책을 꺼내는 손 · 팔 위주로 보임
 * 가로 위치: 사진 오른쪽 32%(얼굴이 있는 부분)를 화면 오른쪽 밖으로 밀어(right -Npx) 손 · 책이 화면 오른쪽 끝에 오게
 *   (히어로 높이가 화면별로 고정이라 사진 크기도 고정 → px 값 = 사진 폭 × 32%:
 *    모바일 228 · 태블릿 291 · 데스크톱 279 · 넓은 화면 314)
 * 사진 왼쪽(글 쪽)은 마스크로 서서히 투명하게 → 남색 바탕에 자연스럽게 스며듦
 * 확대 기준점은 손 · 책 쪽(가로 60% · 위 15%)
 */
const EDU_BG: HeroBg = {
  src: "https://cdn.hanuribook.com/img/hanuribook/company_child.jpg",
  cls: "origin-[60%_15%] bg-[length:auto_120%] bg-[right_-228px_top] md:bg-[length:auto_150%] md:bg-[right_-291px_top] lg:bg-[right_-279px_top] 2xl:bg-[right_-314px_top] [mask-image:linear-gradient(to_left,#000_300px,transparent_560px)] md:[mask-image:linear-gradient(to_left,#000_340px,transparent_620px)] lg:[mask-image:linear-gradient(to_left,#000_340px,transparent_620px)]",
};

// 한우리의 다섯 가지 약속
const PROMISES = [
  { no: "첫째", text: "어린이와 청소년이 즐겁게 책을 읽고 자유롭게 토론할 수 있는 독서환경을 만들겠습니다." },
  { no: "둘째", text: "어린이와 청소년이 좋은 책을 쉽게 접할 수 있도록 좋은 책 선정과 보급에 최선을 다하겠습니다." },
  { no: "셋째", text: "어린이와 청소년에게 흥미 있고 효율적인 독서 프로그램과 지도 방법을 꾸준히 개발하겠습니다." },
  { no: "넷째", text: "어린이와 청소년이 독서를 통해 자신의 소질을 계발하고 훌륭한 인성을 기르도록 힘쓰겠습니다." },
  { no: "다섯째", text: "어린이와 청소년이 독서를 생활화하여 창의적인 인재로 성장하도록 지도하고 이끌어 나가겠습니다." },
];

/**
 * 회사소개 > 교육 철학: 사업 영역과 같은 레이아웃 · 색(짙은 남색 + 주황 포인트)
 * 히어로(아이 사진 배경 + '책 읽는 사람이 세상을 이끌어 갑니다') → 한우리는 약속합니다(소개 문구 + 다섯 가지 약속)
 */
export default function CompanyPhilosophy() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-pretendard tracking-[-0.03em] text-[#1F1F1F]">
      <Header active="company" sub="교육 철학" crumbs={"회사소개 > 교육 철학"} />
      <main className="flex-[1_0_auto] pb-16 lg:pb-24">
        <TitleSection
          id="co-title"
          title={
            <>
              책 읽는 사람이
              <br />
              <span>세상을 이끌어 갑니다</span>
            </>
          }
          desc={[
            "독서 문화를 선도하는 한우리 가족은 책이 지닌 위대한 가치와 독서의 위력을 되새기며",
            "미래를 열어갈 다음 세대가 효과적이고 능동적인 독서 생활을 영위할 수 있도록",
            "교육 활동에 임합니다.",
          ]}
          descMobile={[
            "독서 문화를 선도하는 한우리 가족은",
            "책이 지닌 위대한 가치와",
            "독서의 위력을 되새기며",
            "미래를 열어갈 다음 세대가",
            "효과적이고 능동적인 독서 생활을",
            "영위할 수 있도록 교육 활동에 임합니다.",
          ]}
          bg={EDU_BG}
        />

        <Section id="co-promise" first>
          <Title id="co-promise" icon="features" color={NAVY}>
            한우리는 약속합니다
          </Title>
          <p className="m-0 text-[15px] leading-[1.8] break-keep text-[#333333] lg:text-[17px]">
            <b className="font-extrabold text-[#E6450F]">책</b>은 인류가 쌓아 올린 지식과 지혜의 보고이며,{" "}
            <b className="font-extrabold text-[#E6450F]">독서</b>는 나 자신과 세상을 이해하는 최선의 통로입니다.
            <br className="max-md:hidden" /> 한우리는 책이 지닌 가치와 독서가 지닌 힘을 믿으며 어린이와 청소년의 독서 교육에 힘쓰고자
            다음과 같이 약속합니다.
          </p>
          {/* 약속 카드(번호 카드 격자): 큰 주황 번호(01~05) + '첫째' 라벨 → 짧은 남색 선 → 약속 문장
              모바일 1열 · 태블릿 2열 · 데스크톱 3열. 마지막(다섯째) 카드는 남색 바탕으로 강조 */}
          <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {PROMISES.map((p, i) => {
              const last = i === PROMISES.length - 1;
              return (
                <li
                  key={p.no}
                  className={`flex flex-col gap-3 rounded-[20px] border border-solid p-5 lg:gap-4 lg:rounded-[24px] lg:p-7 ${
                    last ? "border-[#14234A] bg-[#14234A]" : "border-[#DDE2EE] bg-white"
                  }`}
                >
                  <span className="flex items-baseline gap-2">
                    <span
                      className={`text-[34px] leading-none font-extrabold tracking-[-0.03em] lg:text-[44px] ${last ? "text-[#FFB27A]" : "text-[#F26522]"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-[15px] font-extrabold lg:text-[17px] ${last ? "text-white" : "text-[#14234A]"}`}>{p.no}</span>
                  </span>
                  <span className={`h-[3px] w-8 rounded-full ${last ? "bg-white/40" : "bg-[#14234A]"}`} aria-hidden="true" />
                  <p
                    className={`m-0 text-[14px] leading-[1.7] break-keep lg:text-[17px] ${last ? "text-[#E8ECF5]" : "text-[#333333]"}`}
                  >
                    {p.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
