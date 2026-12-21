import SectionLabel from "@/components/common/SectionLabel";
import CheckIcon from "@/components/common/CheckIcon";

type Level = {
  title: string;
  accent: string;
  soft: string;
  /** 대상(권장 연령) · 목표(히어로 교재 카드에서 옮겨 옴) */
  target: string;
  goal: string;
  points: string[];
  /** 카드 안 오른쪽에 둘 장식 캐릭터 */
  character?: { src: string; w: number; h: number };
};

// 단계별 세부 학습 내용 (색상은 히어로 섹션 교재 카드의 강조색과 맞춤)
const LEVELS: Level[] = [
  {
    title: "꿈꾸는 새싹 1",
    accent: "#E8508A",
    soft: "#FDF0F5",
    target: "6세",
    goal: "생각하는 힘의 기초는 상상력, 풍부한 상상력 기르기",
    points: ["필독서를 통해 창의적 표현 활동하기", "다양한 어휘를 익히고, 활용하기"],
    character: { src: "https://cdn.hanuribook.com/img/icon/kinder_cha_05.png", w: 510, h: 574 },
  },
  {
    title: "꿈꾸는 새싹 2",
    accent: "#7C5CE6",
    soft: "#F3F0FE",
    target: "7세",
    goal: "듣기와 말하기, 읽기와 쓰기, 생각하기의 기본 다지기",
    points: [
      "초등 교과 연계 활동을 통해 초등 과정 대비하기",
      "주제별 다양한 어휘를 익히며 기초 독해력 기르기",
      "우리나라와 세계의 옛이야기를 읽고 교과 학습의 기초 다지기",
    ],
  },
];

/** 주요 특징(구 학습 목표): 꿈꾸는 새싹 1·2 누리과정·초등교과 연계 학습 내용 */
export default function LevelsSection() {
  return (
    <section
      className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-13 lg:gap-5 lg:pt-24"
      aria-labelledby="k-levels"
    >
      <div className="text-center">
        <SectionLabel>주요 특징</SectionLabel>
        {/* 제목: 히어로 설명글을 옮겨 옴(두 줄) */}
        <h2 className="font-allimjang mx-0 my-1.5 text-[24px] font-extrabold break-keep lg:text-[34px]" id="k-levels">
          {/* 첫째 줄: 작고 얇게(보조) · 둘째 줄: 크고 굵게(강조) */}
          <span className="mb-0.5 block text-[17px] font-medium text-[#555555] lg:mb-1 lg:text-[22px]">상상력과 언어 감각 키워주는</span>
          창의독서 프로그램
        </h2>
      </div>
      <div className="mt-1.5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-5">
        {LEVELS.map((lv) => (
          <article
            key={lv.title}
            // 캐릭터는 카드 오른쪽 아래 구석에 — 대상 · 목표는 전체 폭, 아래 체크 목록만 오른쪽을 비워 겹치지 않게 함
            className="relative flex flex-col gap-3.5 rounded-[20px] p-5 lg:gap-4 lg:rounded-[24px] lg:p-7"
            style={{ background: lv.soft }}
          >
            {lv.character && (
              <img
                className="pointer-events-none absolute right-3 bottom-3 block h-14 w-auto select-none lg:right-6 lg:bottom-5 lg:h-24"
                src={lv.character.src}
                width={lv.character.w}
                height={lv.character.h}
                alt=""
                aria-hidden="true"
                loading="lazy"
              />
            )}
            <h3 className="m-0 text-[18px] font-extrabold text-[#1F1F1F] lg:text-[24px]">{lv.title}</h3>
            {/* 대상 · 목표: 왼쪽 흰 알약 라벨(카드 강조색 글자) · 오른쪽 내용 */}
            <dl className="m-0 flex flex-col gap-2 lg:gap-2.5">
              {[
                ["대상", lv.target],
                ["목표", lv.goal],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start gap-2.5 lg:gap-3">
                  <dt
                    className="inline-flex w-[52px] flex-none items-center justify-center rounded-full bg-white py-0.5 text-[14px] leading-[1.5] font-bold lg:w-[60px] lg:text-[16px]"
                    style={{ color: lv.accent }}
                  >
                    {k}
                  </dt>
                  <dd className="m-0 pt-px text-[15px] leading-[1.55] font-bold break-keep text-[#1F1F1F] lg:text-[18px]">{v}</dd>
                </div>
              ))}
            </dl>
            <span className="block h-px w-full" style={{ background: `${lv.accent}33` }} aria-hidden="true" />
            <ul className={`m-0 flex list-none flex-col gap-2 p-0 lg:gap-2.5 ${lv.character ? "pr-[84px] lg:pr-28" : ""}`}>
              {lv.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 text-[15px] leading-[1.55] lg:text-[18px] break-keep text-[#333333]">
                  <CheckIcon color={lv.accent} />
                  {pt}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
