/**
 * 단기특강 상세 페이지 데이터(전단 내용을 옮긴 것)
 * - 과정(SpecialProgram)마다: 색 · 히어로(태그 · 상단 문구 · 제목 · 핵심 문구 · 뱃지 · 수업 정보) · 본문 블록
 * - 본문 블록 종류: points(특징 카드) / steps(단계 카드) / flow(수업 흐름) / tables(표)
 * - 페이지(SPECIAL_PAGES)마다 과정 1개, 또는 여러 개(위쪽 탭으로 전환 — 예: 별별문학독해 | 교과문학탐독)
 * ※ 전단의 교재 표지 · 지면 이미지는 아직 CDN 주소가 없어 넣지 않음(다다어휘 수업 내용 지면은 로컬 에셋)
 */

import type { StaticImageData } from "next/image";
import vocabStep1 from "@/assets/images/special/vocab_step1.png";
import vocabStep2 from "@/assets/images/special/vocab_step2.png";
import vocabStep3 from "@/assets/images/special/vocab_step3.png";

/** 로컬 이미지(import) → SpecialImage. import 한 이미지 주소에는 배포 경로(basePath)가 자동으로 붙음 */
function localImg(img: StaticImageData): SpecialImage {
  return { src: img.src, w: img.width, h: img.height };
}

/**
 * 색: accent 강조(라벨 · 태그 · 번호 바탕) / dark 진한 띠 · 표 머리 / soft 연한 바탕 / hi 형광펜 강조
 * - onAccent: accent 바탕 위 글자색(기본 흰색 — 노랑처럼 밝은 강조색이면 진한 색)
 * - ink: 흰 바탕 위에 쓰는 강조 글자색(기본 accent — 밝은 강조색이면 같은 계열의 진한 색)
 */
/** 주요 특징 짧은 문구 카드 아이콘 이름 */
export type PointIcon =
  | "book" | "layers" | "link" | "pen" | "bulb" | "search" | "target" | "words" | "context" | "speak"
  | "scroll" | "puzzle" | "idcard" | "hourglass" | "scales" | "docpen";

export type SpecialTheme ={ accent: string; dark: string; soft: string; hi: string; onAccent?: string; ink?: string };

/** 테마 기본값을 채운 글자색 */
export const onAccentOf = (t: SpecialTheme) => t.onAccent ?? "#FFFFFF";
export const inkOf = (t: SpecialTheme) => t.ink ?? t.accent;

/** 이미지(CDN 주소 · 원본 크기) */
export type SpecialImage = { src: string; w: number; h: number };

/** 본문 블록 공통: theme 가 있으면 이 블록만 그 색으로(한 페이지에 과정이 여러 개일 때 과정별 색) */
export type SpecialBlock = SpecialBlockBody & { theme?: SpecialTheme };

type SpecialBlockBody =
  // 과정 안내 카드(중고등정규 중등 '과정 안내'와 같은 모양): 왼쪽 정렬 아이콘 제목 + 2열 카드
  // 카드 = 학년 라벨(chip 색) + 학습 기간 뱃지 → 과정명(+ 부제) → 목표(굵게) → 회색 박스(체크 목록) → 회색 박스(구성 정보)
  // id: 같은 페이지 안 이동용(히어로 카드에서 #id 로 이동) / color: 과정 강조색(체크 · 부제 · 뱃지)
  | {
      kind: "courseCards";
      label: string;
      items: {
        id?: string;
        name: string;
        sub?: string;
        grade: string;
        chip: { bg: string; fg: string };
        period?: string;
        color: string;
        goal: string;
        points?: string[];
        info?: [string, string][];
      }[];
    }
  // 과정 소개(한 페이지에 과정이 여러 개일 때 과정 사이 구분): 연한 띠 위 가운데 — 대상 태그 · 상단 문구 · 과정명 · 보조 문구 · 핵심 문구 · 뱃지 · 수업 정보
  | {
      kind: "intro";
      id?: string; // 같은 페이지 안 이동용(#id)
      flush?: boolean; // true 면 위 여백 없이 바로 위 띠에 붙임(역사 특강: 한국사봄 띠 → 한국사람 띠)
      tag: string;
      tagSub?: string; // 연령 박스 안 아래 작은 보충(예: (중2~3))
      eyebrow?: string;
      name: string;
      logo?: SpecialImage; // 있으면 과정명 자리에 로고 이미지(대체 글 = name)
      logoCls?: string; // 로고 높이(비율이 달라 과정마다)
      children?: SpecialBlockBody[]; // 소개 박스 안에 이어서 보여 줄 블록들(주요 특징 · 수업 흐름 등 — 박스 안이라 흰 바탕으로)
      titleSub?: string;
      slogan?: string; // 과정명 아래 핵심 문구(없으면 생략)
      desc?: string; // 핵심 문구 아래 소개글
      descBox?: boolean; // true 면 소개글 + 수업 정보(교재 구성 등)를 흰 설명 박스 하나로 묶음(다다어휘 설명 박스와 비슷한 모양)
      descTitle?: string; // 설명 박스 제목(강조 글자색 굵게, 소개글 위 — 다다어휘 '다다어휘는,'과 같은 모양)
      badges?: string[];
      info: [string, string][];
    }
  | {
      kind: "points";
      title: string;
      sub?: string;
      band?: boolean; // true 면 연한 색 배경 띠(전체 폭) 위에 — 라벨 · 카드는 흰 바탕
      heading?: string; // 라벨 아래 큰 제목(줄바꿈 시 마지막 줄은 강조 글자색)
      center?: boolean; // true 면 카드 안 글을 가운데 정렬
      accentEm?: boolean; // true 면 descEm(강조 부분)을 강조 글자색으로
      cardBg?: string; // 과정 소개 띠 안 짧은 문구 카드의 바탕색(없으면 흰색) — 이때 아이콘 동그라미는 흰색
      notes?: string[]; // 과정 소개 띠 안 카드 아래 부연 설명(흰 박스 안 점 목록)
      iconBg?: boolean; // true 면 아이콘 동그라미를 아이콘색(dark)을 옅게 깐 바탕(그림자 없음), 아니면 흰 바탕 + 그림자
      row?: boolean; // true 면 모바일부터 카드 3개를 가로 한 줄로(한국사봄 주요 특징처럼) — 좁은 칸이라 모바일은 여백 · 글자를 줄임
      // label: 'Point.1' 같은 작은 라벨 / title: 굵은 제목 / desc: 설명 / descEm: 설명 안에서 강조할 부분 / em: 강조 문장(설명 뒤)
      // icon: 짧은 문구 카드(주요 정보 띠 안)에 쓰는 아이콘 이름 — BlockSection 의 POINT_ICONS
      items: { label: string; title?: string; desc?: string; descEm?: string; em?: string; icon?: PointIcon }[];
    }
  // items.em: true 면 그 단계 카드를 강조(강조색 바탕 + 흰 글자)
  | { kind: "steps"; title: string; sub?: string; items: { title: string; desc?: string; em?: boolean }[] }
  // boxed: true 면 단계를 › 로 잇는 대신 번호 붙은 박스로(순서별 박스)
  // groups.heading · desc: 묶음(차시) 부연 설명 — 라벨 옆 굵은 소제목 + 아래 설명글(순서별 박스에서만)
  | {
      kind: "flow";
      title: string;
      sub?: string;
      boxed?: boolean;
      groups: { label: string; note?: string; heading?: string; desc?: string; items: string[] }[];
    }
  // 고민 말풍선: 가운데 제목(\n 줄바꿈) + 채팅처럼 좌우 번갈아 놓는 말풍선(icon: 말하는 사람 아이콘)
  // em: 제목 속 강조할 부분(강조 글자색 + 형광펜 밑줄)
  // answer: 고민 말풍선 아래 선생님 답변 말풍선(em 부분은 강조)
  | {
      kind: "bubbles";
      title: string;
      em?: string;
      sub?: string; // 제목 아래 작은 문구(subEm 부분은 강조 글자색)
      subEm?: string;
      subAlert?: boolean; // true 면 subEm 앞에 경고 아이콘(삼각형 + 느낌표, emColor 색)
      emColor?: string; // 제목 아래 문구 · 말풍선 강조 글자색(없으면 강조 글자색 ink)
      bubbleBg?: [string, string]; // 말풍선 바탕(왼쪽 줄, 오른쪽 줄) — 없으면 강조색을 옅게
      figures?: SpecialImage[]; // 있으면 모아 보기: 2열 칸마다 말풍선 + 그 아래 고민하는 인물(figures[i])
      perSlide?: number; // 슬라이드 한 장에 보여 줄 고민 수(기본 1, 2면 학부모 두 명이 좌우로 나란히)
      fade?: boolean; // true 면 장이 옆으로 밀리지 않고 사라졌다 나타남
      items: { text: string; em?: string; icon?: SpecialImage }[]; // em: 말풍선 안 강조 부분
      answer?: { title?: string; titleSub?: string; logo?: SpecialImage; kit?: string; text: string; em?: string; icon?: SpecialImage }; // title/titleSub: 설명 섹션 제목 · 괄호 속 보조 제목
    }
  // 설명 섹션(따로): 고민 말풍선 없이 설명 박스만(고민 말풍선 아래 설명 박스와 같은 모양) — | 는 데스크톱에서만 줄바꿈
  | { kind: "about"; title?: string; titleSub?: string; kit?: string; text: string; em?: string }
  // 학습 효과 띠: 진한 배경 띠 + 가운데 라벨 · 노란 제목 · 설명 + 노란 카드(카드 문장 속 em 부분을 굵게)
  // items.title: 카드 굵은 제목(있으면 번호 아래 · 설명 위) / em: 설명 안 굵게 할 부분(빈 문자열이면 없음)
  // eyebrow: 제목 위 작은 문구(없으면 생략)
  // title · desc 는 없으면 생략(라벨 바로 아래 카드)
  // numbered: true 면 아이콘 없이 번호를 강조한 카드(큰 번호 → 짧은 선 → 설명)
  | {
      kind: "effects";
      label: string;
      eyebrow?: string;
      title?: string;
      desc?: string;
      numbered?: boolean;
      // icon: 카드 아이콘을 직접 고름(있으면 번호 생략) — 없으면 순서대로 책 · 전구 · 연필 · 체크
      items: { title?: string; text: string; em: string; icon?: EffectIcon }[];
    }
  // 과정 카드: 가운데 라벨 + 3열(2개면 2열) 카드(과정 로고(없으면 과정명 글자) → 대상 설명(\n 줄바꿈) → 구분선 → 굵은 제목)
  // href: 카드를 누르면 이동할 같은 페이지 안 위치(#id, 없으면 링크 없음) / color: 과정명 글자색(없으면 강조 글자색)
  | {
      kind: "courses";
      label: string;
      items: { name: string; logo?: SpecialImage; desc: string; title: string; href?: string; color?: string }[];
    }
  // 단계 카드: 왼쪽 진한 칸(작은 문구 + 'N단계') + 오른쪽 제목 · 설명
  // heading: 라벨 아래 큰 제목(줄바꿈 시 첫 줄 강조색) / pre · desc 는 없으면 생략
  // image: 단계 지면 이미지(있으면 카드형 — 위 번호 · 제목 띠 + 아래 이미지)
  // imageBg: 이미지 카드 색(없으면 진한 색 dark)
  | {
      kind: "stages";
      label: string;
      heading?: string;
      imageBg?: string;
      items: { pre?: string; step: string; title: string; desc?: string; image?: SpecialImage }[];
    }
  // 교재 구성: 가운데 라벨 + 연한 박스 안 교재 이미지(없으면 생략) → 아래 구성 목록 가로 한 줄
  | { kind: "kit"; label: string; image?: SpecialImage; items: string[] }
  // 수업 흐름 박스(초등심화 '…수업은 이렇게 진행돼요'와 같은 모양): 제목(em 부분 강조색) + 호(단계)별 열 → 차시별 활동명 · 설명
  // label: 박스 위 가운데 라벨(없으면 생략) / items.desc: 없으면 생략
  | {
      kind: "lessons";
      label?: string;
      title?: string; // 박스 안 제목(없으면 생략)
      em?: string;
      hideHead?: boolean; // true 면 칸 위 색 띠(head · sub) · 줄 사이 구분선 없이, 주제 글자도 보통 굵기 진회색으로 차시 목록만(head 는 구분용으로만 씀)
      cols: { head: string; sub?: string; items: { session: string; title: string; desc?: string }[] }[];
    }
  | {
      kind: "tables";
      title: string;
      sub?: string;
      // caption: 표 위 작은 제목 / head: 머리줄(비우면 머리줄 없음, 첫 칸은 줄 이름 칸) / rows: 줄 이름 + 칸들. 칸 안 \n 은 줄바꿈
      tables: { caption?: string; head: string[]; rows: { label: string; cells: string[] }[] }[];
    };

export type SpecialProgram = {
  name: string; // 탭 · 브레드크럼에 쓰는 이름
  tag: string; // 히어로 대상 태그
  logoCls?: string; // 로고 높이 조정(없으면 h-[120px] lg:h-44)
  // 히어로 배경 이미지(패턴): 히어로 전체를 덮도록 확대(size — CSS background-size), 위치(position), 투명도(opacity)
  // rotate: 회전 각도(있으면 띠(band 높이 px, 이미지 아래쪽만)를 여러 줄 쌓은 큰 판을 회전해 깔기)
  // opacityLg: 데스크톱 불투명도(없으면 opacity)
  heroBg?: { src: string; size: string; position: string; repeat?: string; opacity: number; opacityLg?: number; rotate?: number; band?: number };
  heroColor?: string; // 히어로 바탕색(없으면 theme.soft — 단기특강 공통 베이지 #F7F1E6)
  tagTone?: { bg: string; fg: string }; // 태그 색(없으면 강조색 바탕 + 강조색 위 글자색)
  eyebrow?: string; // 제목 위 문구(없으면 표시 안 함)
  title: string;
  logo?: SpecialImage; // 있으면 히어로 제목 자리에 로고 이미지(대체 글 = title)
  heroBooks?: SpecialImage[]; // 히어로 로고 아래 교재 나열(왼쪽 권이 맨 앞, 조금씩 겹침, 오른쪽에서 차례로 미끄러져 나타남)
  titleSub?: string; // 제목 아래 작은 문구
  slogan: string; // 핵심 문구(안의 \n 은 모바일에서만 줄바꿈 — 데스크톱은 띄어쓰기)
  // 핵심 문구 안 강조 부분(slogan 안 글자 그대로) — 과정 강조 글자색으로 표시
  sloganEm?: string;
  heroInfoBorder?: boolean; // 히어로 정보 박스에 강조색 테두리(2px, 60%)
  badges?: string[];
  info: [string, string][]; // 수업 정보 [항목, 내용] — 내용 안 \n 은 줄바꿈
  // 히어로 과정 카드(있으면 초등정규 어휘리더 히어로처럼: 가운데 라벨(tag) → 제목 → 핵심 문구 → 2열 카드, 정보 박스 대신)
  // 카드: 위 연한 과정색 영역에 교재 표지(cover, 없으면 과정명 글자) → 과정명 → 수업 정보 줄들 → '자세히 보기'(href: 같은 페이지 안 #id)
  heroCards?: { name: string; cover?: SpecialImage; color: string; soft: string; info: [string, string][]; href?: string }[];
  theme: SpecialTheme;
  // true 면 섹션 제목을 초등정규 상세 페이지처럼 가운데 둥근 라벨(SectionLabel)로 — 아니면 왼쪽 정렬 타일 아이콘 제목
  centered?: boolean;
  blocks: SpecialBlock[];
};

/** 학습 효과 카드 아이콘 이름(그림은 sections/BlockSection 의 EFFECT_ICON) */
export type EffectIcon = "book" | "bulb" | "pencil" | "check" | "search";

export type SpecialProgramId = "hangul" | "vocab" | "nonfiction" | "history" | "literature" | "society";

const SESSIONS = ["1차시", "2차시", "3차시", "4차시"];

/**
 * 문학 통합 페이지의 과정별 색(교재 표지 색에서 뽑음)
 * - 별별문학독해: 복숭아빛 바탕 #FFEDDF(표지) + 포인트 색은 로고 '별별'의 짙은 갈색 #962F34(더 진한 띠 · 칸은 #6E2226)
 * - 교과문학탐독: 연한 하늘 바탕 + 제목의 파랑 #3769B2 + 남색 #413B6E
 */
const LIT_MIDDLE_THEME: SpecialTheme = { accent: "#962F34", onAccent: "#FFFFFF", ink: "#962F34", dark: "#6E2226", soft: "#FFEDDF", hi: "#FFE27A" };
const LIT_HIGH_THEME: SpecialTheme = { accent: "#3769B2", onAccent: "#FFFFFF", ink: "#3769B2", dark: "#413B6E", soft: "#E8F5FC", hi: "#FFE08A" };

/**
 * 한국사 통합 페이지의 과정별 색(받은 과정 표의 머리 색에서 뽑음)
 * - 한국사봄: 베이지 #F5D88E(밝아서 위 글자는 진한 갈색 #4A3712,
 *   흰 바탕 위 글자 · 진한 띠는 같은 계열의 진한 황갈색 #8A6516 · #8F6A1A)
 * - 한국사람: 올리브 #8A9858(흰 바탕 위 글자는 진한 #66733A)
 */
const HIST_A_THEME: SpecialTheme = { accent: "#F5D88E", onAccent: "#4A3712", ink: "#8A6516", dark: "#8F6A1A", soft: "#FBF3DE", hi: "#FFE27A" };
const HIST_B_THEME: SpecialTheme = { accent: "#8A9858", onAccent: "#FFFFFF", ink: "#66733A", dark: "#5C6833", soft: "#F1F3E6", hi: "#FFE08A" };

/** 블록들에 같은 색(theme)을 붙임 — 한 페이지 안에서 과정별로 색을 나눌 때 */
function withTheme(theme: SpecialTheme, blocks: SpecialBlockBody[]): SpecialBlock[] {
  return blocks.map((b) => ({ ...b, theme }));
}

export const SPECIAL_PROGRAMS: Record<SpecialProgramId, SpecialProgram> = {
  hangul: {
    name: "참깨한글",
    tag: "유아 한글 프로그램",
    // 태그: 로고 '참깨'의 살구 핑크 바탕 + 흰 글자
    tagTone: { bg: "#E0654F", fg: "#FFFFFF" },
    // 히어로 배경 패턴: 45도 회전. 폭 500px(높이 약 666px) 이미지의 아래쪽 440px만 띠로 잘라 가로 반복 → 띠를 쌓아 회전
    // (위쪽 약 31%(≈207px)에 있는 '참깨 한글' 글자는 띠 밖으로 잘림), 글이 잘 읽히게 옅게(불투명도 5%)
    heroBg: {
      src: "https://cdn.hanuribook.com/img/hanuribook/ko_03.png",
      size: "500px auto",
      position: "left bottom",
      repeat: "repeat-x",
      opacity: 0.05,
      rotate: 45,
      band: 440,
    },
    title: "참깨 한글",
    logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_ko.png", w: 572, h: 380 },
    heroBooks: [
      { src: "https://cdn.hanuribook.com/img/cover/ko_01.png", w: 448, h: 602 },
      { src: "https://cdn.hanuribook.com/img/cover/ko_02.png", w: 452, h: 598 },
      { src: "https://cdn.hanuribook.com/img/cover/ko_03.png", w: 448, h: 597 },
    ],
    slogan: "5 · 6 · 7세 한글 프로그램",
    info: [
      ["대상", "5~7세"],
      ["학습 기간", "3개월"],
    ],
    // 포인트 색: 노랑(accent — 위 글자는 진한 색) + 로고 '참깨'의 살구 핑크(dark — 진한 띠 · 단계 칸 · 말풍선, ink — 라벨 · 강조 글자)
    // soft(주요 색 · 히어로 바탕 포함): 단기특강 공통 베이지
    theme: { accent: "#FFC61A", onAccent: "#3A2A00", ink: "#C24E3B", dark: "#E0654F", soft: "#F7F1E6", hi: "#FFD84D" },
    centered: true,
    blocks: [
      {
        kind: "bubbles",
        title: "우리 아이 첫 한글 공부,\n어떻게 시작할지 고민이시죠?",
        em: "첫 한글",
        // 다다어휘 고민 섹션과 같은 모션: 한 장에 엄마 두 명을 좌우로(4개 고민 → 2장), 사라졌다 나타나며 자동으로 넘어감
        perSlide: 2,
        fade: true,
        // 말풍선: 기본 반투명 색(강조색 25% · 진한색 12%)을 흰 바탕 위에 섞은 것과 같은 불투명 색 —
        // 반투명이면 꼬리(마름모)가 말풍선과 겹친 부분이 진해 보여 경계가 생기므로 불투명으로 통일
        bubbleBg: ["#FFF1C6", "#FBECE9"],
        // 슬라이드: 말풍선 + 그 아래 고민하는 엄마(질문 순서대로 mom_01 · 02 · 03 · 04)
        figures: [
          { src: "https://cdn.hanuribook.com/img/icon/mom_01.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_02.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_03.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_04.png", w: 1024, h: 1024 },
        ],
        items: [
          { text: "아이가 한글을 재미있게 접할 수 있었으면 좋겠어요!", icon: { src: "https://cdn.hanuribook.com/img/icon/mom_01.png", w: 1024, h: 1024 } },
          { text: "책을 읽으면서 자연스럽게 익힐 수 있나요?", icon: { src: "https://cdn.hanuribook.com/img/icon/mom_02.png", w: 1024, h: 1024 } },
          { text: "스스로 읽고 쓰는 단계까지 갔으면 좋겠어요!", icon: { src: "https://cdn.hanuribook.com/img/icon/mom_03.png", w: 1024, h: 1024 } },
          { text: "선생님이 직접 밀착 지도하는 수업 없을까요?", icon: { src: "https://cdn.hanuribook.com/img/icon/mom_04.png", w: 1024, h: 1024 } },
        ],
        answer: {
          title: "참깨 한글은",
          logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_ko.png", w: 572, h: 380 },
          text: "한글을 처음 배우는 유아도 맥락 속에서 자연스럽게 익히며, |읽고 이해하는 힘의 기초를 다질 수 있습니다.", // | : 데스크톱에서만 줄바꿈
          kit: "워크북 3권, 필독서 6권, 쓰기 공책 3권, 붙임딱지", // 설명 박스 안 교재 구성 줄
          icon: { src: "https://cdn.hanuribook.com/img/icon/teacher.png", w: 1024, h: 1024 },
        },
      },
      {
        kind: "courses",
        label: "학습 과정",
        items: [
          {
            name: "참깨 한글 1",
            logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_ko_01.png", w: 501, h: 450 },
            desc: "한글을 처음 시작하는\n5세 2학기 ~ 6세",
            title: "한글 기초 다지기",
          },
          {
            name: "참깨 한글 2",
            logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_ko_02.png", w: 572, h: 463 },
            desc: "복잡한 한글이 어려운\n6 ~ 7세",
            title: "한글 이해 높이기",
          },
          {
            name: "참깨 한글 3",
            logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_ko_03.png", w: 423, h: 353 },
            desc: "초등 입학을 앞둔\n7세 후반 ~",
            title: "한글 자신감 기르기",
          },
        ],
      },
      {
        kind: "points",
        title: "주요 특징",
        // 특징 섹션 타이틀(두 줄 — 마지막 줄 강조 글자색)
        heading: "책을 읽으며 한글을 재미있게 깨치는\n한글 프로그램",
        iconBg: true,
        items: [
          // icon: 카드 위 아이콘(책 · 전구 · 층)
          {
            label: "Point.1",
            desc: "한글 떼는 것은 물론 글을 읽고 이해하는 기초 능력을 갖출 수 있어요.",
            descEm: "글을 읽고 이해하는 기초 능력",
            icon: "book",
          },
          {
            label: "Point.2",
            desc: "필독서를 읽고 주제별 수업을 통해 맥락 속에서 한글을 배우며 생각하는 힘을 키울 수 있어요.",
            descEm: "맥락 속에서 한글을 배우며 생각하는 힘",
            icon: "bulb",
          },
          {
            label: "Point.3",
            desc: "아이의 수준에 따라 단계를 선택해 배울 수 있고, 한우리 유치·초등 프로그램으로의 연결 학습이 가능해요.",
            descEm: "한우리 유치·초등 프로그램으로의 연결 학습",
            icon: "layers",
          },
        ],
      },
      {
        kind: "stages",
        label: "수업 내용",
        items: [
          {
            pre: "한글의 기초를 다지는",
            step: "1단계",
            title: "기본 자모음 알기",
            desc: "기본 모음부터 자음, 쌍자음까지 필독서와 연계한 한글 해득 활동을 통해 쉽게 이해해요.",
          },
          {
            pre: "한글의 이해를 높이는",
            step: "2단계",
            title: "글자의 짜임 알기",
            desc: "글자의 짜임부터 받침, 복잡한 모음, 겹받침까지 소리 구조를 이해하며 이해 기반의 한글 해득을 경험해요.",
          },
          {
            pre: "한글의 자신감을 기르는",
            step: "3단계",
            title: "유창하게 읽고 쓰기",
            desc: "여러 가지 낱말을 익히고, 배운 낱말로 문장을 만들어 보며 초등 입학 전 스스로 읽고 쓰는 기본기를 길러줍니다.",
          },
        ],
      },
      {
        kind: "lessons",
        title: "단계별 수업은 이렇게 진행돼요",
        em: "단계별",
        cols: [
          {
            head: "1단계",
            sub: "기본 자모음 알기",
            items: [
              { session: "1차시", title: "《숨바꼭질 ㅏㅑㅓㅕ》", desc: "모음자를 알아 보아요." },
              { session: "2차시", title: "《랄랄라 ㄱㄴㄷ》", desc: "자음자를 알아 보아요." },
              { session: "3차시", title: "하마의 가방은 어디 있을까?", desc: "자음자와 모음자를 합쳐 보아요." },
              { session: "4차시", title: "꽃밭에서 까르륵", desc: "똑같은 자음자끼리 만난 자음자를 알아 보아요." },
            ],
          },
          {
            head: "2단계",
            sub: "글자의 짜임 알기",
            items: [
              { session: "1차시", title: "《나랑 만나, ㅏ》", desc: "글자의 짜임을 알아 보아요." },
              { session: "2차시", title: "《주무르고 늘리고》", desc: "받침이 있는 글자를 알아 보아요." },
              { session: "3차시", title: "모음과 모음이 만나면", desc: "여러 가지 모음자를 알아 보아요." },
              { session: "4차시", title: "자음자끼리 만난 받침", desc: "자음자끼리 만난 받침을 알아 보아요." },
            ],
          },
          {
            head: "3단계",
            sub: "유창하게 읽고 쓰기",
            items: [
              { session: "1차시", title: "《어서 오세요! ㄱㄴㄷ뷔페》", desc: "여러 낱말을 읽고 써 보아요." },
              { session: "2차시", title: "《구름 한 숟가락 ㄱㄴㄷ》", desc: "문장을 짓고 읽어 보아요." },
              { session: "3차시", title: "바르게 읽어요", desc: "낱말과 문장을 알맞게 읽어요." },
              { session: "4차시", title: "바르게 써요", desc: "낱말과 문장을 알맞게 써 보아요." },
            ],
          },
        ],
      },
      {
        kind: "effects",
        label: "학습 효과",
        // "|": 모바일에서만 줄바꿈
        title: "쉽게 깨치고,|자신 있게 읽고 쓰는 한글",
        numbered: true,
        items: [
          { text: "체계적인 한글 학습으로 문해력 기초를 다져요.", em: "문해력 기초" },
          { text: "필독서와 연계한 주제별 한글 해득 활동으로 복잡한 한글도 쉽게 이해해요.", em: "한글도 쉽게" },
          { text: "여러 가지 낱말을 익히고 문장 짓기를 통하여 바르게 읽고 쓰며 한글의 자신감을 길러요.", em: "한글의 자신감" },
        ],
      },
    ],
  },

  vocab: {
    name: "다다어휘",
    // 참깨한글과 같은 구성: 프로그램 구분 태그 → 정보 타일 2개(대상 · 학습 기간) → 가운데 라벨 섹션들
    tag: "어휘력 향상 프로그램",
    title: "다다어휘",
    logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_special6.png", w: 518, h: 183 },
    // 가로로 긴 로고라 기본보다 조금 작게
    logoCls: "h-24 lg:h-36",
    // 히어로 배경 패턴: 참깨한글과 같이 45도 회전. 다다어휘 표지(폭 500px, 높이 약 671px)를 통째로 띠(671px)로 가로 반복 → 띠를 쌓아 회전
    // 글이 잘 읽히게 옅게(불투명도 5%)
    heroBg: {
      src: "https://cdn.hanuribook.com/img/hanuribook/special6.png",
      size: "500px auto",
      position: "left top",
      repeat: "repeat-x",
      rotate: 45,
      band: 671,
      opacity: 0.05,
    },
    // 히어로 교재 나열(참깨한글과 같은 부채꼴 배치 · 모션) — 2권: 왼쪽(1권)이 앞
    heroBooks: [
      { src: "https://cdn.hanuribook.com/img/cover/special6_01.jpg", w: 400, h: 552 },
      { src: "https://cdn.hanuribook.com/img/cover/special6_02.jpg", w: 400, h: 551 },
    ],
    slogan: "초등 어휘력 향상 프로그램",
    sloganEm: "어휘력 향상",
    info: [
      ["대상", "초등 2~4학년"],
      ["학습 기간", "2개월(8차시)"],
    ],
    // 주요 색: 베이지(soft) / 포인트 색: 초록 #3AB26F(accent · dark — 위 글자는 흰색, 교재 지면 테두리와 같은 색)
    // 흰 바탕 위 강조 글자(ink)는 한 톤 진한 초록
    theme: { accent: "#3AB26F", onAccent: "#FFFFFF", ink: "#23864F", dark: "#3AB26F", soft: "#F7F1E6", hi: "#FFE066" },
    centered: true,
    blocks: [
      {
        kind: "bubbles",
        title: "글을 읽는데, 뜻을 모르는 아이?\n문제는 바로 '어휘력 부족'입니다.",
        em: "'어휘력 부족'",
        sub: "놓치면 안 되는 아이의 어휘력 '빨간불' 신호",
        subEm: "'빨간불'",
        subAlert: true,
        // '빨간불' 신호 · 고민 강조는 붉은색
        emColor: "#E03131",
        // 말풍선: 연한 노랑 두 톤을 번갈아
        bubbleBg: ["#FFF3C4", "#FFEBA6"],
        // 역사 특강과 같이 한 장에 학부모 두 명을 좌우로(4개 고민 → 2장), 넘김 모션은 사라졌다 나타남
        perSlide: 2,
        fade: true,
        // 슬라이드: 질문마다 말풍선 + 그 아래 고민하는 엄마(질문 순서대로 mom_06 · 07 · 03 · 04)
        figures: [
          { src: "https://cdn.hanuribook.com/img/icon/mom_06.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_07.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_03.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_04.png", w: 1024, h: 1024 },
        ],
        items: [
          { text: "교과서를 다 읽고도 단어 뜻을 자꾸 물어봐요", em: "단어 뜻을 자꾸 물어봐요" },
          { text: "단어 뜻은 아는데, 막상 문장으로는 못 써요", em: "막상 문장으로는 못 써요" },
          { text: "선생님 말씀으로는 수업 시간에 자꾸 멍하니 있대요.", em: "수업 시간에 자꾸 멍하니" },
          { text: "모르는 단어가 많아 아예 공부할 의욕이 사라졌어요.", em: "공부할 의욕이 사라졌어요" },
        ],
        answer: {
          title: "다다어휘는,",
          text: "헷갈리는 말, 교과서 속 한자어, 관용어, 속담 등 |초등생이 꼭 알아야 할 필수 어휘를 담은 《문어잼》 시리즈를 기반으로 |어휘력과 독해력을 통합적으로 키울 수 있는 어휘력 향상 프로그램입니다.", // | : 데스크톱에서만 줄바꿈
          kit: "워크북 2권, 필독서 4권", // 설명 박스 안 교재 구성 줄
        },
      },
      {
        kind: "points",
        title: "주요 특징",
        band: true,
        heading: "교과서를 제대로 읽게 만드는\n어휘력 집중 향상 프로그램",
        center: true,
        accentEm: true,
        iconBg: true,
        // 한국사봄 주요 특징처럼 모바일에서도 카드 3개를 가로 한 줄로
        row: true,
        items: [
          // 설명과 강조 문구를 한 줄로(강조 부분만 더 굵게)
          // icon: 카드 위 아이콘(설명에 맞춤: 단어장 · 문장 속 낱말 · 말풍선 + 연필) — 아이콘이 있으면 Point 라벨은 생략
          { label: "Point.1", desc: "교과서 이해에 꼭 필요한 어휘 285개 수록", descEm: "어휘 285개 수록", icon: "words" },
          { label: "Point.2", desc: "읽으면서 뜻이 잡히는 맥락 중심 학습", descEm: "맥락 중심 학습", icon: "context" },
          { label: "Point.3", desc: "평가에 바로 적용 가능한 쓰기 / 말하기 훈련", descEm: "쓰기 / 말하기 훈련", icon: "speak" },
        ],
      },
      {
        kind: "stages",
        label: "수업 내용",
        heading: "초등 필수 교과 어휘부터\n글쓰기 활용까지 탄탄하게!",
        // 단계마다 교재 지면 이미지(로컬 에셋). 카드 색은 포인트 색(초록 — 지면 테두리와 같은 색)
        items: [
          { step: "1", title: "어휘를 문맥과 상황에 맞게 체득하기", image: localImg(vocabStep1) },
          { step: "2", title: "필독서 어휘 익히기", image: localImg(vocabStep2) },
          { step: "3", title: "어휘를 통합하여 표현하기", image: localImg(vocabStep3) },
        ],
      },
      {
        kind: "effects",
        label: "학습 효과",
        title: "어휘력이 자라면 독해력과\n교과 자신감이 함께 올라갑니다.",
        numbered: true,
        items: [
          { title: "학교 교과서가 쉬워져요", text: "교과 어휘를 미리 익혀 수업 내용을 쉽게 이해해요.", em: "" },
          { title: "독해력이 함께 자라나요", text: "문장을 읽고 파악하는 힘이 눈에 띄게 좋아져요.", em: "" },
          { title: "교실에서 바로 활용해요", text: "배운 단어를 학교 발표와 글쓰기에 표현해요.", em: "" },
        ],
      },
    ],
  },

  nonfiction: {
    name: "똑독해",
    // 구성: 프로그램 구분 태그 → 수업 정보(대상 · 학습 기간 · 교재 구성) → 고민 슬라이드 → 주요 특징(띠) → 수업 내용(표) → 학습 효과
    tag: "초등 비문학 독해 프로그램",
    title: "똑독해",
    logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_special3_01.png", w: 582, h: 248 },
    // 로고: 기본보다 작게
    logoCls: "h-20 lg:h-[120px]",
    // 히어로 배경 패턴: 다다어휘와 같이 45도 회전. 똑독해 3호 표지(원본 393×525 → 폭 500px, 높이 약 668px)를 통째로 띠(668px)로 가로 반복 → 띠를 쌓아 회전, 옅게(불투명도 5%)
    heroBg: {
      src: "https://cdn.hanuribook.com/img/hanuribook/special3_03.png",
      size: "500px auto",
      position: "left top",
      repeat: "repeat-x",
      rotate: 45,
      band: 668,
      opacity: 0.05,
    },
    // 히어로 교재 나열(참깨한글 · 다다어휘와 같은 부채꼴 배치 · 모션) — 3권: 가운데(2권)가 앞
    heroBooks: [
      { src: "https://cdn.hanuribook.com/img/cover/special3_01.jpg", w: 265, h: 344 },
      { src: "https://cdn.hanuribook.com/img/cover/special3_02.jpg", w: 260, h: 345 },
      { src: "https://cdn.hanuribook.com/img/cover/special3_03.jpg", w: 400, h: 544 },
    ],
    slogan: "똑똑한 초등 비문학 독해 기본서",
    sloganEm: "비문학 독해",
    // 히어로 정보: 참깨한글과 같은 정보 타일 2개(대상 · 학습 기간) — 교재 구성은 아래 설명 섹션 박스 안으로
    info: [
      ["대상", "초등 4~6학년"],
      ["학습 기간", "3개월(12차시)"],
    ],
    // 주요 색: 로고의 주황 #F26532(accent · dark — 위 글자는 흰색) + 단기특강 공통 베이지 바탕(soft)
    // 흰 바탕 위 강조 글자(ink)는 한 톤 진한 주황
    theme: { accent: "#F26532", onAccent: "#FFFFFF", ink: "#D2471A", dark: "#F26532", soft: "#F7F1E6", hi: "#FFE14D" },
    centered: true,
    blocks: [
      {
        kind: "bubbles",
        title: "확! 어려워지는\n비문학 지문이 걱정이라면?",
        em: "비문학 지문",
        // 말풍선: 연한 주황 · 연한 노랑을 번갈아
        bubbleBg: ["#FFE6DA", "#FFF3C4"],
        // 역사 특강과 같이 한 장에 학부모 두 명을 좌우로(4개 고민 → 2장), 넘김 모션은 사라졌다 나타남
        perSlide: 2,
        fade: true,
        // 질문 순서대로 mom_03 · 04 · 06 · 05
        figures: [
          { src: "https://cdn.hanuribook.com/img/icon/mom_03.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_04.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_06.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/mom_05.png", w: 1024, h: 1024 },
        ],
        items: [
          { text: "비문학 지문의 서술형 평가에 약한 편이에요!" },
          { text: "문학은 좋아하는데 비문학은 싫어해요!" },
          { text: "다른 분야보다 사회, 과학, 경제 분야를 특히 힘들어해요." },
          { text: "고학년이 되면서 어려워지는 평가가 걱정돼요!" },
        ],
        // 설명 섹션(참깨한글 · 다다어휘와 같은 설명 박스): 제목 → 소개글(| : 데스크톱에서만 줄바꿈) → 교재 구성
        answer: {
          title: "똑독해는,",
          text: "11가지의 비문학 독해 원리와 전략을 이해하고 |사회 · 과학 · 경제 분야의 지문에 적용한 뒤, 교과 개념으로 확장하여 |독해력과 사고력을 한 번에 잡는 ‘초등 비문학 독해’ 기본서입니다.",
          kit: "워크북 3권, 필독서 3권",
          icon: { src: "https://cdn.hanuribook.com/img/icon/teacher.png", w: 1024, h: 1024 },
        },
      },
      {
        kind: "points",
        title: "주요 특징",
        band: true,
        heading: "독해력과 사고력을 한 번에 잡는\n비문학 독해력 집중 향상 프로그램",
        // 아이콘 카드(다다어휘와 같은 모양): 아이콘(옅은 동그라미) → 굵은 제목 → 설명, 가운데 정렬
        center: true,
        iconBg: true,
        items: [
          // 아이콘: 읽기 = 책, 탐구 = 돋보기, 생각 = 전구
          { label: "Point.1", icon: "book", title: "비문학 지문 읽기의 힘", desc: "필독서를 읽으며 ‘사회, 과학, 경제’ 영역의 글을 두루 살핍니다." },
          { label: "Point.2", icon: "search", title: "독해 원리 탐구의 힘", desc: "초등학생이 알아야 할 비문학 독해 원리를 담았습니다." },
          { label: "Point.3", icon: "bulb", title: "교과 개념과 연계한 생각의 힘", desc: "교과서 지문에 적용하여 사고를 확장하고 서술형 쓰기를 연습합니다." },
        ],
      },
      {
        // 표(가로 스크롤) 대신 호별 칸(모바일은 위아래로 쌓임) — 칸마다 1~4차시 독해 원리
        kind: "lessons",
        label: "수업 내용",
        title: "사회 · 과학 · 경제 지문으로 익히는 11가지 비문학 독해 원리",
        em: "11가지 비문학 독해 원리",
        cols: [
          {
            head: "1호",
            sub: "사회",
            items: [
              { session: "1차시", title: "중심 내용 찾기" },
              { session: "2차시", title: "사실-의견 구별하기" },
              { session: "3차시", title: "설명 방법 파악하기 1", desc: "(정의 · 예시)" },
              { session: "4차시", title: "글의 의도와 관점 파악하기" },
            ],
          },
          {
            head: "2호",
            sub: "과학",
            items: [
              { session: "1차시", title: "구조 파악하기" },
              { session: "2차시", title: "추론하기" },
              { session: "3차시", title: "설명 방법 파악하기 2", desc: "(비교 · 대조 · 인과 · 분석)" },
              { session: "4차시", title: "시각 자료 해석하기" },
            ],
          },
          {
            head: "3호",
            sub: "경제",
            items: [
              { session: "1차시", title: "질문하기" },
              { session: "2차시", title: "설명 방법 파악하기 3", desc: "(과정 · 인용 · 구분 · 분류)" },
              { session: "3차시", title: "비판하기" },
              { session: "4차시", title: "11가지 독해 원리 종합하기" },
            ],
          },
        ],
      },
      {
        kind: "effects",
        label: "학습 효과",
        // 카드 3개: 아이콘 없이 큰 번호(01 · 02 · 03) → 짧은 선 → 설명(한글 · 어휘 페이지와 같은 모양)
        numbered: true,
        items: [
          { text: "초등 고학년이 알아야 할 11가지 비문학 독해 원리를 학습합니다.", em: "" },
          { text: "학교 평가에 대비해, 교과서 지문을 활용한 서술형 평가 실전 연습을 합니다.", em: "" },
          { text: "필독서 지문으로 2028년 개편 수능(통합사회·과학) 대비 배경지식을 습득합니다.", em: "" },
        ],
      },
    ],
  },

  // 한국사 통합 페이지: 문학 통합 페이지(literature)와 같은 레이아웃
  // 공통 히어로(두 과정 카드) → 과정별 소개 띠 → 그 과정 섹션들(과정별 색 — 한국사봄: 주황, 한국사람: 올리브)
  history: {
    name: "한국사봄 | 한국사람",
    tag: "한국사 집중 프로그램",
    title: "역사 특강",
    // 목록 카드 설명과 같은 문구
    slogan: "한국사 집중 대비",
    sloganEm: "한국사",
    // 히어로 배경 패턴: 한국사람 교재 표지(258×340 → 폭 600px, 높이 약 791px — 다른 특강보다 2배 크게)를 45도 회전해 옅게(5%) 반복
    heroBg: {
      src: "https://cdn.hanuribook.com/img/hanuribook/special1_02.png",
      size: "600px auto",
      position: "left top",
      repeat: "repeat-x",
      rotate: 45,
      band: 791,
      opacity: 0.05,
    },
    info: [],
    // 히어로: 두 과정 카드(교재 표지 + 과정명 + 수업 정보, 누르면 아래 과정 소개로 이동)
    heroCards: [
      {
        name: "한국사봄",
        cover: { src: "https://cdn.hanuribook.com/img/hanuribook/special1_01.png", w: 258, h: 342 },
        color: HIST_A_THEME.ink!,
        soft: HIST_A_THEME.soft,
        info: [
          ["대상", "초등 5~6학년"],
          ["학습 기간", "3개월(12주)"],
        ],
        href: "#hist-a",
      },
      {
        name: "한국사람",
        cover: { src: "https://cdn.hanuribook.com/img/hanuribook/special1_02.png", w: 258, h: 340 },
        color: HIST_B_THEME.ink!,
        soft: HIST_B_THEME.soft,
        info: [
          ["대상", "중학생"],
          ["학습 기간", "2개월(8주)"],
        ],
        href: "#hist-b",
      },
    ],
    // 페이지 주요 색(히어로 배경 등): 단기특강 공통 베이지. 강조색은 한국사봄(주황)
    theme: { ...HIST_A_THEME, soft: "#F7F1E6" },
    // 섹션 제목: 유아정규와 같은 가운데 라벨 + 제목
    centered: true,
    // 받은 내용(과정 표 · 과정별 특징 4개)만으로 구성: 과정별 소개 띠(대상 · 과정명 · 핵심 문구 · 학습 기간) → 주요 특징(4개)
    // 수업 내용 · 수업 흐름 · 교재 구성 등은 받으면 문학 페이지처럼 블록을 더할 것
    blocks: [
      // 학부모 고민: 다다어휘 고민 섹션과 같은 구성(제목 → 말풍선 슬라이드 + 고민하는 엄마)
      // 받은 문구에 강조 · 답변 박스가 없어 생략(받으면 em · answer 추가)
      {
        kind: "bubbles",
        title: "우리 아이, 역사를 힘들어해요!",
        em: "역사를 힘들어해요!",
        // 말풍선: 한국사봄 베이지 · 한국사람 올리브를 옅게 번갈아
        bubbleBg: ["#FBEDC6", "#ECEFD9"],
        // 한 장에 학부모 두 명을 좌우로(4개 고민 → 2장)
        perSlide: 2,
        // 넘김 모션: 사라졌다 나타남
        fade: true,
        // 질문 순서대로 child_01 · 02 · 03 · 04
        figures: [
          { src: "https://cdn.hanuribook.com/img/icon/child_01.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/child_02.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/child_03.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/child_04.png", w: 1024, h: 1024 },
        ],
        items: [
          { text: "역사 시기별 순서가 헷갈려요!" },
          { text: "외워야 할 내용이 너무 많아요!" },
          { text: "지루하고 재미가 없어요!" },
          { text: "인물과 용어가 어려워요!" },
        ],
        // 선생님 답변 박스(다른 특강 고민 섹션과 같은 모양)
        answer: {
          text: "나날이 중요해지는 한국사!\n한우리 역사 특강과 함께라면 한국사가 쉬워집니다.",
          em: "한우리 역사 특강과 함께라면 한국사가 쉬워집니다.",
          icon: { src: "https://cdn.hanuribook.com/img/icon/teacher.png", w: 1024, h: 1024 },
        },
      },
      // 한국사봄(주황)
      ...withTheme(HIST_A_THEME, [
        {
          kind: "intro",
          id: "hist-a",
          tag: "초등 5~6학년",
          name: "한국사봄",
          slogan: "한국사 집중 학습",
          info: [["교재 구성", "워크북 3권, 필독서 6권, 부교재 1권, 별책, 부록(학생용 역사 인물 카드)"]],
          // 주요 특징: 문학 특강처럼 소개 띠 안 짧은 문구 카드(라벨 + 아이콘 + 문구)
          children: [
            {
              kind: "points",
              title: "주요 특징",
              // 카드 바탕: 한국사봄 주요 색(베이지)
              cardBg: "#F5D88E",
              items: [
                { label: "Point.1", title: "교과 내용 맞춤 연표 학습", icon: "scroll" },
                { label: "Point.2", title: "다양한 입체적 탐구 활동", icon: "puzzle" },
                { label: "Point.3", title: "주요 인물과 개념 정리", icon: "idcard" },
              ],
              notes: [
                "초등 5~6학년 수준에서 한국사의 흐름을 큰 줄기로 이해할 수 있습니다.",
                "주요 사건이 일어나게 된 시대적 배경과 그 사건의 역사적 의의를 유기적으로 이해할 수 있습니다.",
                "지도의 투명 필름 위에 직접 따라 그리거나 표기하며 역사 지도 학습을 합니다.",
                "다양한 읽기 자료를 통해 배경지식을 확장하고 역사 관련 상식을 쌓을 수 있습니다.",
              ],
            },
            {
              // 수업 내용: 소개 띠 안에 작게(문학 특강 수업 내용 모양을 줄인 것) — 받은 표(1~12차시 주제)를 4차시씩 세 칸으로
              kind: "lessons",
              label: "수업 내용",
              // 칸 위 차시 색 띠 · 줄 사이 구분선 없이(차시는 줄마다 표시)
              hideHead: true,
              cols: [
                {
                  head: "1~4차시",
                  items: [
                    { session: "1차시", title: "구석기 시대부터 철기 시대까지" },
                    { session: "2차시", title: "삼국의 성립부터 신라의 삼국 통일까지" },
                    { session: "3차시", title: "남북국 시대부터 고려 전기까지" },
                    { session: "4차시", title: "혼란했던 시기를 지나 공민왕의 개혁까지" },
                  ],
                },
                {
                  head: "5~8차시",
                  items: [
                    { session: "5차시", title: "조선이 세워지고 발전하기까지" },
                    { session: "6차시", title: "왜란과 호란의 아픔을 겪으면서" },
                    { session: "7차시", title: "변화를 맞이하는 조선 후기 사회 1" },
                    { session: "8차시", title: "변화를 맞이하는 조선 후기 사회 2" },
                  ],
                },
                {
                  head: "9~12차시",
                  items: [
                    { session: "9차시", title: "근대 국가 수립을 위한 노력" },
                    { session: "10차시", title: "나라를 되찾기 위한 노력" },
                    { session: "11차시", title: "광복부터 6.25 전쟁까지" },
                    { session: "12차시", title: "시련을 딛고 발전하는 대한민국" },
                  ],
                },
              ],
            },
          ],
        },
      ]),
      // 한국사람(올리브)
      ...withTheme(HIST_B_THEME, [
        {
          kind: "intro",
          id: "hist-b",
          flush: true,
          tag: "중학생",
          name: "한국사람",
          slogan: "내신 · 수능 한국사 집중 준비",
          info: [["교재 구성", "워크북 2권, 필독서 2권, 보조 필독서 1권, 부록(수불석권(手不釋卷)/좌도우사(左圖右史: 교사 제공용))"]],
          children: [
            {
              kind: "points",
              title: "주요 특징",
              // 카드 바탕: 한국사람 올리브를 연하게(진한 글자가 잘 읽히는 밝기)
              cardBg: "#DCE2C3",
              items: [
                { label: "Point.1", title: "시대별 주요 사건 정리", icon: "hourglass" },
                { label: "Point.2", title: "역사적 쟁점 찬반 토론", icon: "scales" },
                { label: "Point.3", title: "유형별 글쓰기로 수행평가 대비", icon: "docpen" },
              ],
              notes: [
                "교과 개념 이해와 역사적 사고력 향상, 두 가지를 한꺼번에 잡습니다.",
                "한국사와 미술사를 연계해 이해합니다.",
                "한국사 논쟁 토론과 다양한 표현 활동을 통해 창의적인 사고를 확장합니다.",
                "사료와 지도를 활용하여 이해의 깊이를 더하고 이해의 폭을 넓힙니다.",
              ],
            },
            {
              // 수업 내용(한국사봄과 같은 모양): 받은 표(워크북 1권 1~4차시 · 2권 5~8차시)를 권별 두 칸으로
              kind: "lessons",
              label: "수업 내용",
              hideHead: true,
              cols: [
                {
                  head: "워크북 1권",
                  items: [
                    { session: "1차시", title: "우리 역사가 시작되다" },
                    { session: "2차시", title: "고대 국가가 형성되다" },
                    { session: "3차시", title: "새로운 통일 왕조, 고려가 서다" },
                    { session: "4차시", title: "아침의 나라, 조선이 서다" },
                  ],
                },
                {
                  head: "워크북 2권",
                  items: [
                    { session: "5차시", title: "조선 후기, 변화의 바람이 불다" },
                    { session: "6차시", title: "위기의 조선, 지주와 개화의 갈림길에 서다" },
                    { session: "7차시", title: "대한 제국, 제국주의의 소용돌이 속에서 국권을 외치다" },
                    { session: "8차시", title: "시대의 아픔을 넘어 통일을 꿈꾸다" },
                  ],
                },
              ],
            },
          ],
        },
      ]),
    ],
  },

  // 문학 통합 페이지: 별별문학독해(예비 중1) + 교과문학탐독(예비고)을 탭 없이 한 페이지에(참깨한글과 같은 가운데 라벨 구성)
  // 공통 히어로 → 학습 과정(두 과정 카드) → 과정별 소개 띠 + 그 과정 섹션들(과정별 색 — 별별: 주황, 교과: 초록)
  literature: {
    name: "별별문학독해 | 교과문학탐독",
    tag: "문학 집중 프로그램",
    title: "문학 특강",
    slogan: "중등 교과 및 수능 연계 작품 분석",
    sloganEm: "수능 연계",
    // 히어로 배경 패턴: 별별 문학 독해 교재 표지를 45도 회전해 옅게(5%) 반복 — 다른 단기특강 히어로와 같은 방식
    heroBg: {
      src: "https://cdn.hanuribook.com/img/hanuribook/special2_01.png",
      size: "300px auto",
      position: "left top",
      repeat: "repeat-x",
      rotate: 45,
      band: 394,
      opacity: 0.05,
    },
    info: [],
    // 히어로: 초등정규 어휘리더처럼 두 과정 카드(누르면 아래 과정 소개로 이동)
    heroCards: [
      {
        name: "별별 문학 독해",
        cover: { src: "https://cdn.hanuribook.com/img/hanuribook/special2_01.png", w: 260, h: 341 },
        color: LIT_MIDDLE_THEME.ink!,
        soft: LIT_MIDDLE_THEME.soft,
        info: [
          ["대상", "예비 중학생"],
          ["학습 기간", "3개월"],
        ],
        href: "#lit-middle",
      },
      {
        name: "교과 문학 탐독",
        cover: { src: "https://cdn.hanuribook.com/img/hanuribook/special7.png", w: 800, h: 1071 },
        color: LIT_HIGH_THEME.ink!,
        soft: LIT_HIGH_THEME.soft,
        info: [
          ["대상", "예비 고등학생"],
          ["학습 기간", "2개월"],
        ],
        href: "#lit-high",
      },
    ],
    // 페이지 주요 색(히어로 배경 등): 단기특강 공통 베이지. 강조색은 별별(짙은 갈색)
    theme: { ...LIT_MIDDLE_THEME, soft: "#F7F1E6" },
    // 섹션 제목: 유아정규와 같은 가운데 라벨 + 제목
    centered: true,
    blocks: [
      // 학부모 고민 슬라이드(역사 특강과 같은 구성): 한 장에 학생 두 명을 좌우로(4개 고민 → 2장), 사라졌다 나타나는 넘김
      {
        kind: "bubbles",
        title: "문학 때문에 고민이신가요?",
        em: "고민이신가요?",
        // 말풍선: 별별 복숭아빛 · 교과 하늘색을 옅게 번갈아
        bubbleBg: ["#FBE3D6", "#DDEEF8"],
        perSlide: 2,
        fade: true,
        // 질문 순서대로 junior_01 · 05 · 03 · 04
        figures: [
          { src: "https://cdn.hanuribook.com/img/icon/junior_01.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/junior_05.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/junior_03.png", w: 1024, h: 1024 },
          { src: "https://cdn.hanuribook.com/img/icon/junior_04.png", w: 1024, h: 1024 },
        ],
        items: [
          { text: "어떤 작품을 선택해야 할지 모르겠어요!" },
          { text: "교과서 속 문학 작품, 읽을 시간이 부족해요!" },
          { text: "공부를 위한 소설 읽기, 재미가 없어요!" },
          { text: "문학 작품 속 어휘가 생소하고 어려워요!" },
        ],
        // 선생님 답변 박스(역사 특강과 같은 모양 — 첫 문장 뒤 줄바꿈, 뒷문장 노랑 강조)
        answer: {
          text: "점점 수준이 높아지는 문학!\n한우리 문학 특강과 함께라면 문학이 재밌어집니다.",
          em: "한우리 문학 특강과 함께라면 문학이 재밌어집니다.",
          icon: { src: "https://cdn.hanuribook.com/img/icon/teacher.png", w: 1024, h: 1024 },
        },
      },
      // 별별 문학 독해(짙은 갈색)
      ...withTheme(LIT_MIDDLE_THEME, [
        {
          // 프로그램 주요 정보: 배경색 있는 띠(전체 폭) — 태그 · 로고 · 핵심 문구 · 구성 정보 + 주요 특징(박스 안)
          kind: "intro",
          id: "lit-middle",
          tag: "예비 중1",
          name: "별별 문학 독해",
          // 핵심 문구('중등 문학 개념 완성')는 과정명 아래 대신 아래 '주요 특징' 제목으로
          // 설명 + 교재 구성: 흰 설명 박스 하나로 묶음(다다어휘 설명 박스와 비슷한 모양)
          descBox: true,
          descTitle: "갈래별 주제별 문학 독해는,",
          desc: "문학의 기본 개념을 익히고 교육과정 성취 기준을 달성하며 중학교 국어 교과에 대비하는 예비\u00A0중1을 위한 ‘문학 독해 프로그램’입니다.", // \u00A0: '예비 중1'이 두 줄로 갈라지지 않게
          info: [["교재 구성", "워크북 3권, 필독서 6권, 활동 자료(어휘력 · 문해력 별지/글쓰기 별지)"]],
          children: [
            {
              kind: "points",
              title: "주요 특징",
              heading: "중등 문학 개념 완성",
              items: [
                // 짧은 문구 카드(아이콘 + 문구) — 주요 정보 띠 안이라 BlockSection 의 nested 모양
                { label: "Point.1", title: "중등 교과 수록 문학 읽기", icon: "book" },
                { label: "Point.2", title: "갈래별 주제별 작품 탐구", icon: "layers" },
                { label: "Point.3", title: "비문학 제시문 연계", icon: "link" },
                { label: "Point.4", title: "서술 · 논술형 평가 훈련", icon: "pen" },
              ],
            },
          ],
        },
        {
          // 표(가로 스크롤) 대신 호별 칸 — 모바일은 위아래로 쌓임
          kind: "lessons",
          label: "수업 내용",
          cols: [
            {
              head: "1호",
              items: [
                { session: "1차시", title: "소설 1" },
                { session: "2차시", title: "시" },
                { session: "3차시", title: "소설 2" },
                { session: "4차시", title: "소설과 시" },
              ],
            },
            {
              head: "2호",
              items: [
                { session: "1차시", title: "소설 1" },
                { session: "2차시", title: "수필" },
                { session: "3차시", title: "소설 2" },
                { session: "4차시", title: "소설과 수필" },
              ],
            },
            {
              head: "3호",
              items: [
                { session: "1차시", title: "소설 1" },
                { session: "2차시", title: "고전" },
                { session: "3차시", title: "소설 2" },
                { session: "4차시", title: "소설과 고전" },
              ],
            },
          ],
        },
        {
          kind: "flow",
          title: "수업 흐름",
          boxed: true,
          groups: [
            {
              label: "1~3차시",
              heading: "문학의 개념",
              desc: "갈래별로 익혀야 할 문학의 기본 개념을 살펴보고, 이를 적용하여 작품을 내재적 · 외재적 관점으로 감상 및 독해합니다.",
              items: ["문학 기본 개념 파악", "줄거리 정리", "깊이 이해(내재적 관점)", "적용 / 확장(외재적 관점)", "배운 내용 글로 정리"],
            },
            {
              label: "4차시",
              note: "*1, 2호만 해당",
              heading: "문학의 확장",
              desc: "다른 갈래의 작품을 주제별로 묶어서 살펴보며 각 갈래별 특징을 이해하고, 비문학 제시문과 문학 작품을 연계하여 독해 및 감상합니다.",
              items: ["갈래 비교", "비문학과 연결", "서술 · 논술", "배운 내용 글로 정리"],
            },
          ],
        },
        {
          kind: "effects",
          label: "학습 효과",
          items: [
            { text: "중학교 국어 교과서에 수록된 문학 70여 편을 읽어 중등 학습에 대비합니다.", em: "" },
            { text: "갈래별 문학의 기본 개념을 이해하고, 이를 적용하여 문학 작품을 분석 감상합니다.", em: "" },
            { text: "비문학 제시문과의 연계를 통해 독해력을 향상시키고, 서술형 · 논술형 평가에 대비합니다.", em: "" },
          ],
        },
      ]),
      // 교과 문학 탐독(파랑)
      ...withTheme(LIT_HIGH_THEME, [
        {
          // 프로그램 주요 정보: 배경색 있는 띠(전체 폭) — 태그 · 로고 · 핵심 문구 · 뱃지 · 구성 정보 + 주요 특징(박스 안)
          kind: "intro",
          id: "lit-high",
          tag: "예비고",
          tagSub: "(중2~3)",
          name: "교과 문학 탐독",
          // 핵심 문구('내신 및 수능 문학 집중 학습')는 과정명 아래 대신 아래 '주요 특징' 제목으로
          // 설명 + 교재 구성: 흰 설명 박스 하나로 묶음(별별 문학 독해와 같은 모양)
          descBox: true,
          descTitle: "교과 문학 탐독은,",
          desc: "교과서 수록작과 수능 필수 작품을 시대 · 사회적 맥락 속에서 비교 · 분석하며, 고등 국어 내신과 수능 문학 독해의 기초를 다지는 프로그램입니다.",
          info: [
            ["교재 구성", "교재, 필독서, 교재 내 별지 포함\n*수능 및 내신 대비 문항 별지 외 다수"],
          ],
          children: [
            {
              kind: "points",
              title: "주요 특징",
              heading: "내신 및 수능 문학 집중 학습",
              items: [
                { label: "Point.1", title: "교과/수능 연계 문학 읽기", icon: "book" },
                { label: "Point.2", title: "어휘 및 배경지식 확장", icon: "bulb" },
                { label: "Point.3", title: "주제와 맥락을 읽는 탐독", icon: "search" },
                { label: "Point.4", title: "내신 및 평가 실전 대비", icon: "target" },
              ],
            },
          ],
        },
        {
          kind: "steps",
          title: "6단계 문학 탐독 과정",
          items: [
            { title: "미리 보기", desc: "배경지식 활성화" },
            { title: "어휘 충전", desc: "작품 핵심 어휘 습득" },
            { title: "이해와 감상", desc: "인물 · 갈등 · 주제로 작품 종합 분석" },
            { title: "문학과 시대", desc: "시대 맥락 이해로 작품 입체 해석" },
            { title: "문학과 사회", desc: "현대 사회와의 연결" },
            { title: "수행평가", desc: "내신 · 평가 실전 대비", em: true },
          ],
        },
        {
          kind: "effects",
          label: "학습 효과",
          items: [
            { text: "교과서 및 수능 연계 작품을 깊이 읽으며 독해력의 기초를 탄탄하게 다집니다.", em: "" },
            { text: "두 작품을 깊이 연결하고 비교하는 탐독 읽기로 분석력과 사고력을 키웁니다.", em: "" },
            { text: "중학교 내신을 넘어 수능 및 평가원 출제 유형을 반영한 문제풀이와 수행평가 글쓰기로 실전 평가에 대비합니다.", em: "" },
          ],
        },
      ]),
    ],
  },

  society: {
    name: "소클 고등 통합사회",
    tag: "고등 사회 교과 프로그램",
    title: "소클 고등 통합사회",
    // 제목 자리 로고 이미지(대체 글 = title)
    logo: { src: "https://cdn.hanuribook.com/img/hanuribook/logo_special4.png", w: 921, h: 277 },
    logoCls: "h-20 lg:h-[120px]",
    // 섹션 제목: 유아정규와 같은 가운데 라벨 + 제목
    centered: true,
    // 히어로 배경 패턴: 교재 표지를 45도 회전해 옅게(5%) 반복 — 다른 단기특강 히어로와 같은 방식
    heroBg: {
      src: "https://cdn.hanuribook.com/img/hanuribook/special4.png",
      size: "300px auto",
      position: "left top",
      repeat: "repeat-x",
      rotate: 45,
      band: 365,
      opacity: 0.05,
    },
    // 히어로 교재 나열(참깨한글과 같은 부채꼴 배치 · 모션) — 3권: 가운데(2호)가 앞
    heroBooks: [
      { src: "https://cdn.hanuribook.com/img/cover/special4_01.jpg", w: 400, h: 584 },
      { src: "https://cdn.hanuribook.com/img/cover/special4_02.jpg", w: 400, h: 575 },
      { src: "https://cdn.hanuribook.com/img/cover/special4_03.jpg", w: 400, h: 577 },
    ],
    slogan: "고등 사회 교과 프로그램",
    sloganEm: "사회 교과",
    info: [
      ["대상", "예비고 · 고1"],
      // 정보 타일 2개(다다어휘와 같은 모양) — 좁은 타일이라 짧게
      ["학습 기간", "3개월(12차시)"],
    ],
    // 주요 색(accent): 로고 '소클'의 하늘색 #7FAFDE — 위 글자는 흰색 / 포인트 색(dark): 로고의 진회색 #595757
    // 흰 바탕 위 강조 글자(ink)는 읽기 쉽게 한 톤 진한 파랑
    theme: { accent: "#7FAFDE", onAccent: "#FFFFFF", ink: "#3F7FBF", dark: "#595757", soft: "#F7F1E6", hi: "#FFD28A" },
    blocks: [
      // 설명 섹션: 다다어휘 설명 박스와 같은 모양 — 제목(강조 글자색) → 소개 글(| 는 데스크톱에서만 줄바꿈) → 교재 구성
      {
        kind: "about",
        title: "소클 고등 통합사회는,",
        text: "고등학교 1학년 공통과목인 《통합사회》의 교과 개념을 확실하게 잡아 주는 |개념 학습과 사회 현상을 통합적으로 이해하도록 도와주는 |비판적 사고력 학습으로, 고등학교 내신과 대입 수능 및 논\u2060·\u2060구술에 |효과적으로 대비하는 고등 사회 교과 프로그램입니다.",
        kit: "교재 · 필독서 · 별책 각 1권, 교재 내 별지 포함(수능형 문제, 완독 문답, 원고지)",
      },
      {
        kind: "points",
        title: "프로그램 특징",
        heading: "고등학교 1학년 내신 준비를 탄탄하게!",
        items: [
          {
            label: "POINT 1",
            title: "탄탄한 개념 학습",
            desc: "단편적인 개념 확인에 머물지 않고, 교과 개념을 사회 현상이나 실제 삶과 연결하여 문제 해결력과 비판적 사고력을 기릅니다.",
          },
          {
            label: "POINT 2",
            title: "내신 + 수능 동시 대비",
            desc: "2022 개정 교육과정 분석을 토대로 고등학교 공통과목인 《통합사회》의 교과 개념을 꼼꼼하게 학습하며 고등학교 1학년 내신에 대비합니다. 또한, 수능까지 대비하도록 수능 유형 문제를 제시하였습니다.",
          },
          {
            label: "POINT 3",
            title: "고등 통합 사고력 향상",
            desc: "교과 개념과 연계된 문학 · 비문학 필독서를 독해 및 분석하여 교과 내용을 심화하고 확장하며, 이를 바탕으로 주요 대학의 구술형 면접에도 효과적으로 대비합니다.",
          },
        ],
      },
      {
        // 표(가로 스크롤) 대신 호별 칸(모바일은 위아래로 쌓임) — 차시마다 내용(title) + 영역(desc)
        kind: "lessons",
        label: "수업 내용",
        cols: [
          {
            head: "1호",
            items: [
              { session: "1차시", title: "통합적 관점 /\n인간, 사회, 환경과 행복", desc: "통합사회 교과 개념 1" },
              { session: "2차시", title: "자연환경과 인간", desc: "통합사회 교과 개념 2" },
              { session: "3차시", title: "생활공간과 사회", desc: "통합사회 교과 개념 3" },
              { session: "4차시", title: "《별난 사회 선생님의 한국 지리네요》", desc: "통합사회 독서" },
            ],
          },
          {
            head: "2호",
            items: [
              { session: "1차시", title: "사회 정의와 불평등", desc: "통합사회 교과 개념 1" },
              { session: "2차시", title: "시장 경제와 지속가능 발전", desc: "통합사회 교과 개념 2" },
              { session: "3차시", title: "세계화와 평화", desc: "통합사회 교과 개념 3" },
              { session: "4차시", title: "《경제학이 그렇게 어려운가요?》", desc: "통합사회 독서" },
            ],
          },
          {
            head: "3호",
            items: [
              { session: "1차시", title: "문화와 다양성", desc: "통합사회 교과 개념 1" },
              { session: "2차시", title: "인권 보장과 헌법", desc: "통합사회 교과 개념 2" },
              { session: "3차시", title: "미래와 지속가능한 삶", desc: "통합사회 교과 개념 3" },
              { session: "4차시", title: "《멋진 신세계》", desc: "통합사회 독서" },
            ],
          },
        ],
      },
      {
        kind: "effects",
        label: "학습 효과",
        items: [
          // 카드: 굵은 제목 + 설명
          { title: "교과 개념과 원리 다지기", text: "고등학교 《통합사회》의 교과 개념 학습으로 완벽한 내신 대비", em: "" },
          { title: "종합적 사고력", text: "추론적 · 대안적 · 비판적 · 통합적 사고력 향상", em: "" },
          { title: "확실한 학습력과 대입 준비", text: "서술 · 논술 · 수행 평가 · 수능형 문항 등으로 지필고사와 대입 실전 연습", em: "" },
        ],
      },
    ],
  },
};

/** 상세 페이지: 라우트마다 보여 줄 과정(여러 개면 위쪽 탭으로 전환) */
export type SpecialPageId = "hangul" | "vocab" | "nonfiction" | "history" | "literature" | "society";

export const SPECIAL_PAGES: Record<SpecialPageId, { crumb: string; programs: SpecialProgramId[] }> = {
  hangul: { crumb: "참깨한글", programs: ["hangul"] },
  vocab: { crumb: "다다어휘", programs: ["vocab"] },
  nonfiction: { crumb: "똑독해", programs: ["nonfiction"] },
  history: { crumb: "한국사봄 | 한국사람", programs: ["history"] },
  literature: { crumb: "별별문학독해 | 교과문학탐독", programs: ["literature"] },
  society: { crumb: "소클 고등 통합사회", programs: ["society"] },
};
