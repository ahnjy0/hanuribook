import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import Title, { Section } from "@/views/TeacherSpecial/sections/Title";
import TitleSection, { type HeroBg } from "./sections/TitleSection";
import { NAVY } from "./useCompany";

/**
 * 아이 사진 배경: 책장 앞에서 책을 꺼내는 아이(아이는 오른쪽, 알록달록한 책장은 왼쪽)
 * 아이 얼굴까지 보이게: 사진 높이를 히어로 높이에 맞추고(100%) 오른쪽 위에 붙임 → 책을 꺼내는 손부터 얼굴까지 사진 전체 높이가 보임
 *   (히어로 높이가 화면별로 고정이라 사진 폭도 고정: 모바일 594 · 태블릿 606 · 데스크톱 582 · 넓은 화면 654px)
 * 사진 왼쪽(글 쪽)은 마스크로 서서히 투명하게 → 남색 바탕에 자연스럽게 스며듦. 오른쪽(얼굴 쪽)은 가리지 않음
 * 큰 데스크톱(1280px~): 사업 영역 히어로와 같은 자리 — 화면 오른쪽 끝에서 40px(1440px~ 100px) 안쪽에 맞추고 양쪽 끝 스며듦 구간도 같게
 *   사진은 히어로 높이의 170%(폭 약 990px)로 키우고 세로 75% 지점 → 얼굴 · 책을 꺼내는 팔이 보임
 */
const EDU_BG: HeroBg = {
  src: "https://cdn.hanuribook.com/img/hanuribook/company_child.jpg",
  cls: "bg-[length:auto_100%] bg-[right_top] [mask-image:linear-gradient(to_left,#000_220px,transparent_420px)] md:[mask-image:linear-gradient(to_left,#000_340px,transparent_600px)] xl:bg-[length:auto_170%] xl:bg-[right_40px_top_75%] xl:[mask-image:linear-gradient(to_left,transparent_40px,#000_120px,#000_660px,transparent_1000px)] min-[1440px]:bg-[right_100px_top_75%] min-[1440px]:[mask-image:linear-gradient(to_left,transparent_100px,#000_180px,#000_720px,transparent_1060px)] 2xl:[mask-image:linear-gradient(to_left,transparent_100px,#000_180px,#000_800px,transparent_1180px)]",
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
            책은 인류가 쌓아 올린 지식과 지혜의 보고이며,{" "}
            독서는 나 자신과 세상을 이해하는 최선의 통로입니다.
            <br className="max-md:hidden" /> 한우리는 책이 지닌 가치와 독서가 지닌 힘을 믿으며 어린이와 청소년의 독서 교육에 힘쓰고자
            다음과 같이 약속합니다.
          </p>
          {/* 약속 카드(번호 카드 격자): 큰 주황 번호(01~05) + '첫째' 라벨 → 짧은 남색 선 → 약속 문장
              모바일 1열 · 태블릿 2열 · 데스크톱 3열. 다섯 카드 모두 같은 모양(흰 바탕 + 연한 남색 테두리) */}
          <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {PROMISES.map((p, i) => (
              <li
                key={p.no}
                className="flex flex-col gap-3 rounded-[20px] border border-solid border-[#DDE2EE] bg-white p-5 lg:gap-4 lg:rounded-[24px] lg:p-7"
              >
                <span className="flex items-baseline gap-2">
                  <span className="text-[34px] leading-none font-extrabold tracking-[-0.03em] text-[#F26522] lg:text-[44px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] font-extrabold text-[#14234A] lg:text-[17px]">{p.no}</span>
                </span>
                <span className="h-[3px] w-8 rounded-full bg-[#14234A]" aria-hidden="true" />
                <p className="m-0 text-[14px] leading-[1.7] break-keep text-[#333333] lg:text-[17px]">{p.text}</p>
              </li>
            ))}
          </ol>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
