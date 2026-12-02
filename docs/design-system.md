# 한우리독서토론논술 디자인 시스템

새 화면·섹션을 만들거나 고칠 때 따르는 기준입니다. 값은 모두 `src/`에서 실제로 쓰는 Tailwind 임의값이고, 색·크기·간격마다 이름(토큰)을 붙였습니다. 사이트 구조와 페이지별 화면 설명은 [design.md](design.md)를 보세요.

- 배포 사이트: https://ahnjy0.github.io/hanuribook/
- 기술: Next.js 16(App Router, 정적 export) · React · Tailwind CSS v4(Preflight 없음)

> **토큰 적용 방식**: 이 프로젝트에는 `bg-primary` 같은 토큰 클래스가 없습니다. 아래 토큰 이름은 문서용 이름이고, 코드에는 오른쪽 값을 임의값으로 그대로 씁니다(예: `bg-[#F26522]`). 같은 역할에는 반드시 같은 값을 쓰세요.

---

## 1. 기초 원칙

| 원칙 | 규칙 |
|---|---|
| 모바일 우선 | 기본 클래스 = 모바일, `md:` = 태블릿(768px~), `lg:` = 데스크톱(1024px~). `xl:`은 거의 쓰지 않음 |
| 임의값만 사용 | `text-[15px]`, `bg-[#F26522]`, `rounded-[18px]`. `text-sm`·`rounded-lg` 같은 기본 토큰 클래스는 쓰지 않음 |
| 리셋 없음 | 브라우저 기본 스타일이 살아 있음 → `m-0`, `p-0`, `list-none`, `border-0`, `no-underline`을 요소마다 직접 지정 |
| 본문 폭 | 섹션은 `mx-auto max-w-[1200px] px-5 box-border` |
| 2단 배치 | 데스크톱에서 가로 두 칸은 **1:1**(`lg:grid-cols-2`) |
| 줄바꿈 | 한글 문장에는 `break-keep` |
| 한국어 | 화면 문구 · 코드 주석 모두 한국어 |

---

## 2. 색 (Color)

### 2-1. 글자색

| 토큰 | 값 | 용도 |
|---|---|---|
| `text/default` | `#1F1F1F` | 기본 글자(페이지 루트 div에서 상속) · 제목 |
| `text/body` | `#333333` | 본문 · 카드 설명 |
| `text/sub` | `#444444` · `#555555` | 보조 설명 |
| `text/muted` | `#666666` · `#777777` · `#8A8A8A` | 흐린 안내 · 캡션 · 비활성 |
| `text/inverse` | `#FFFFFF` | 진한 바탕 위 글자 |

### 2-2. 브랜드(주황) — 기본 테마

| 토큰 | 값 | 용도 |
|---|---|---|
| `brand/primary` | `#F26522` | 주 버튼 · 타일 아이콘 · 활성 탭 밑줄 · 점 장식 |
| `brand/primary-strong` | `#E6450F` | 메인 프로그램 탭 · 하단 고정 CTA |
| `brand/text` | `#D94E0F` | 제목 속 강조 글자 |
| `brand/text-strong` | `#C2410C` | 링크 · 라벨 글자 · 초등 연령 글자 |
| `brand/hero` | `#FFEDE0` | 히어로 · 배너 바탕(살구) |
| `brand/tint` | `#FFF7F1` | 정보 카드 바탕(연한 살구) |
| `brand/tint-head` | `#FFF1E7` | 카드 머리 띠 |
| `brand/tint-border` | `#FBE7DA` | 연한 살구 카드 테두리 |
| `brand/page-tint` | `#FFFAF7` | 폼 페이지 본문 바탕 |
| `brand/gradient` | `#F68B3C → #F26522 → #E8541E` | 신청 배너 |

### 2-3. 분홍 테마 (유아정규)

`Header`·`BottomNav`에 `theme="pink"`를 주면 주황 대신 아래 값을 씁니다.

| 토큰 | 주황(기본) | 분홍 |
|---|---|---|
| `accent` | `#F26522` | `#EE6D9F` |
| `accent-text` | `#D94E0F` | `#B8326A` |
| `accent-fill` (채운 버튼) | `#F26522` / CTA `#E6450F` | `#D63F7C` |
| `accent-tint` (연한 버튼 바탕) | `#FFF1E8` | `#FDECF3` |
| `accent-tint-border` | `#FFD3B8` | `#F8C9DC` |

`SectionLabel`의 기본색도 분홍(`#B8326A` / `#FDE7F0`)입니다. 다른 페이지에서는 `color`·`bg`를 꼭 넘기세요.

### 2-4. 중립 · 면

| 토큰 | 값 | 용도 |
|---|---|---|
| `surface/page` | `#FFFFFF` | 페이지 바탕 |
| `surface/section-gray` | `#F5F5F7` | FAQ 띠 |
| `surface/input` | `#F7F7F8` | 입력칸 · 동의 상자 |
| `border/input` | `#E4E4E4` | 입력칸 테두리 |
| `border/card` | `#EEEEEE` | 흰 카드(폼 · 안내) 테두리 |
| `border/subtle` | `#EFEFEF` | 목록 카드 · 하단 바 위 선 |
| `info/bg` · `info/text` | `#EAF2FF` · `#2A4A80` | 파란 안내 상자 |

### 2-5. 연령대 색 (바탕 / 글자)

| 연령 | 바탕 | 글자 |
|---|---|---|
| 유아 | `#FFF3C9` | `#8A5A00` |
| 초등 | `#FFE7D9` | `#C2410C` |
| 중등 | `#E2F3E7` | `#1E7334` |
| 고등 | `#E3EDFC` | `#1E4E9C` |

### 2-6. 프로그램 색 (데이터 기반 테마)

프로그램 색은 컴포넌트에 직접 쓰지 않고 **데이터 파일의 테마 객체**에서 읽습니다. 데이터의 색을 바꾸면 상세 페이지, 목록 카드, 메인 카드가 함께 바뀝니다.

| 과정 | 데이터 | 테마 필드 |
|---|---|---|
| 초등정규(어휘 · 독서 · 논리리더) | `src/views/ElementaryDetail/elementaryData.ts` | `accent`(주황 `#C2410C` · 초록 `#2BA04F` · 파랑 `#2B7FF5`), `soft` |
| 초등심화 | `src/views/AdvancedDetail/advancedData.ts` | 과정별 `accent` · `soft` |
| 단기특강 | `src/components/templates/SpecialDetail/specialData.ts` | `SpecialTheme` (아래) |

`SpecialTheme` 필드는 다음과 같습니다.

| 필드 | 뜻 |
|---|---|
| `accent` | 강조색(분야 라벨 바탕 · 포인트) |
| `onAccent` | `accent` 바탕 위 글자색(밝은 강조색이면 진한 글자) |
| `ink` | 흰 바탕 위 강조 글자(밝은 `accent`는 같은 계열의 진한 색) |
| `dark` | 진한 보조색 |
| `soft` | 연한 바탕(단기특강 공통 베이지 `#F7F1E6`) |
| `hi` | 형광펜 · 하이라이트 |

| 특강 | accent | ink |
|---|---|---|
| 참깨한글 | `#FFC61A` | `#C24E3B` |
| 다다어휘 | `#3AB26F` | `#23864F` |
| 똑독해 | `#F26532` | `#D2471A` |
| 한국사봄 / 한국사람 | `#F5D88E` / `#8A9858` | `#8A6516` / `#66733A` |
| 별별문학독해 / 교과문학탐독 | `#962F34` / `#3769B2` | 같은 값 |
| 소클 고등 통합사회 | `#7FAFDE` | `#3F7FBF` |

**투명 테두리 규칙**: 강조색으로 테두리를 낼 때는 `#RRGGBB` 뒤에 `40`(약 25%)을 붙입니다. 예: `style={{ borderColor: \`${accent}40\` }}`.

---

## 3. 글자 (Typography)

### 3-1. 글꼴

- **Pretendard Variable**(`src/assets/fonts`). 페이지 루트에 `font-pretendard`를 붙입니다.
- 자간은 기본 `tracking-[-0.02em]`(루트에서 상속), 큰 제목 · 숫자는 `tracking-[-0.03em]`.
- 굵기는 `font-normal`(본문), `font-bold`(라벨 · 버튼), `font-extrabold`(제목 · 숫자) 세 단계만 씁니다.

### 3-2. 크기 단계 (모바일 → 데스크톱)

| 토큰 | 모바일 | 데스크톱 | 행간 | 예 |
|---|---|---|---|---|
| `display` | 26~28px | `lg:text-[36px]`~`[40px]` | `leading-[1.25]`~`[1.3]` | 페이지 제목(h1) |
| `heading/section` | `text-[22px]`~`[24px]` | `lg:text-[30px]`~`[34px]` | 기본 | 섹션 제목(h2) |
| `heading/card` | `text-[16px]`~`[23px]` | `lg:text-[19px]`~`[26px]` | `leading-[1.25]`~`[1.4]` | 카드 제목 |
| `body` | `text-[14px]`~`[15px]` | `lg:text-[16px]`~`[17px]` | `leading-[1.55]`~`[1.65]` | 본문 · 설명 |
| `caption` | `text-[12px]`~`[13px]` | `lg:text-[13px]`~`[15px]` | `leading-[1.5]` | 보조 · 라벨 |
| `button` | `text-[14px]`~`[17px]` | `lg:text-[15px]`~`[17px]` | — | 버튼 |
| `number` | `text-[30px]` | `lg:text-[40px]` | `leading-none` | 차시 · 단계 번호 |

### 3-3. 데스크톱 자동 확대 규칙 ⚠️

`globals.css`의 레이어 밖 규칙 때문에 **`<main>` 안**의 아래 크기는 데스크톱에서 자동으로 커집니다.

| 클래스 | 데스크톱 실제 크기 |
|---|---|
| `text-[13px]` | 14px |
| `text-[14px]` | 16px |
| `text-[15px]` | 17px |
| `text-[16px]` | 18px |

- 요소에 `md:`/`lg:`/`xl:text-[..]`가 이미 있으면 적용하지 않습니다.
- 데스크톱 크기를 고정하려면 **항상 `lg:text-[..]`를 직접 붙이세요**. 같은 크기를 유지하려면 `text-[16px] lg:text-[16px]`처럼 씁니다.
- Header · Footer · BottomNav는 `<main>` 밖이라 영향이 없습니다.

---

## 4. 간격 · 레이아웃 (Spacing & Layout)

### 4-1. 브레이크포인트

| 이름 | 범위 | 그리드 열(카드 목록 기준) |
|---|---|---|
| 모바일 | ~767px | 1열(작은 카드는 2열) |
| `md` 태블릿 | 768px~ | 2열 |
| `lg` 데스크톱 | 1024px~ | 3열(차시 · 작은 카드는 4열) |

### 4-2. 섹션 틀

```tsx
<section
  className="mx-auto my-0 box-border flex max-w-[1200px] flex-col gap-3.5 px-5 pt-12 lg:gap-5 lg:pt-24"
  aria-labelledby="섹션-제목-id"
>
```

| 토큰 | 모바일 → 데스크톱 |
|---|---|
| `section/top` 섹션 사이 위 여백 | `pt-12` 48px → `lg:pt-24` 96px |
| `section/top-first` 히어로 바로 다음 첫 섹션 | `pt-8` 32px → `lg:pt-14` 56px |
| `section/bottom` 페이지 마지막 섹션 아래 | `pb-12`~`pb-16` → `lg:pb-24` 96px |
| `section/gap` 제목과 내용 사이 | `gap-3.5` 14px → `lg:gap-5` 20px |
| `hero/padding` 히어로 안쪽 | `pt-9 pb-10` → `lg:pt-14 lg:pb-16` |
| `card/gap` 카드 사이 | `gap-3` 12px → `lg:gap-4`~`lg:gap-5` 16~20px |
| `card/padding` 카드 안쪽 | `p-4`~`p-5` → `lg:p-6`~`lg:p-8` |

페이지의 마지막 섹션에는 푸터와 닿지 않도록 반드시 `pb-*`를 둡니다.

### 4-3. 둥근 모서리 (Radius)

| 토큰 | 값 | 대상 |
|---|---|---|
| `radius/hero` | `rounded-b-[32px]`, 배너 24~32px | 히어로 아래 모서리 · 큰 배너 |
| `radius/card` | `rounded-[18px]`~`[22px]` → `lg:rounded-[24px]`~`[28px]` | 카드 |
| `radius/tile` | `rounded-[12px]` → `lg:rounded-[14px]` | 타일 아이콘 · 입력칸 · 작은 버튼 |
| `radius/button` | `rounded-[14px]` 또는 `rounded-full` | 큰 버튼 |
| `radius/pill` | `rounded-full` | 라벨 · 태그 · 알약 목록 |

### 4-4. 그림자 (Elevation)

그림자는 거의 쓰지 않고, 테두리로 면을 나누는 것이 기본입니다.

| 토큰 | 값 | 용도 |
|---|---|---|
| `shadow/rest` | `shadow-[0_6px_16px_rgba(0,0,0,0.05)]` | 히어로 위 떠 있는 카드 |
| `shadow/hover` | `hover:shadow-[0_8px_18px_rgba(0,0,0,0.10)]` + `hover:-translate-y-1` | 링크 카드 마우스오버 |
| `shadow/raised` | `shadow-[0_14px_30px_rgba(0,0,0,0.18)]` | 교재 표지 등 강조 이미지 |
| `shadow/overlay` | `shadow-[0_20px_50px_rgba(0,0,0,0.3)]` | 모달 · 시트 |
| `shadow/drawer` | `shadow-[-12px_0_32px_rgba(0,0,0,0.15)]` | 전체 메뉴 서랍 |

프로그램 색이 있는 영역은 검정 대신 그 색조의 rgba를 씁니다(예: 소크라테스 `rgba(75,46,131,0.06)`).

### 4-5. 컨트롤 높이

| 대상 | 높이 |
|---|---|
| 입력칸 · 보조 버튼 | `h-13`(52px) |
| 큰 버튼 | `h-13`~`h-14`(52~56px) |
| 하단 고정 바 버튼 | `h-14`(56px) |
| 카드 안 작은 버튼 | `h-10` → `lg:h-11` |
| 2뎁스 메뉴 | 40px 이상 |

---

## 5. 움직임 (Motion)

정의는 모두 `src/styles/globals.css`의 `@theme`에 있습니다.

| 클래스 | 길이 · 곡선 | 쓰임 |
|---|---|---|
| `reveal` + `useScrollReveal` | 0.8s `cubic-bezier(0.22,1,0.36,1)` | 스크롤 등장(아래 48px에서 떠오름). 지연은 `--reveal-delay` |
| `animate-card-rise` | 0.8s 같은 곡선 | 카드가 아래에서 차례로 등장 |
| `animate-pop-in` | 0.8s 튀는 곡선 | 히어로 로고 |
| `animate-icon-bob` | 4s 반복 | 아이콘 둥실 |
| `animate-menu-in` / `animate-menu-down` | 0.3s | 전체 메뉴 서랍 / 패널 |
| `animate-sheet-up` | 0.4s | 센터찾기 위치보기 시트 |
| `animate-marquee` | 45s 선형 반복 | 학부모 후기 흐름 |
| 마우스오버 | `transition-[translate,box-shadow] duration-300` | 카드 떠오름 |
| 색 전환 | `transition-colors duration-300` | 버튼 |

**규칙**: 움직임이 있는 요소에는 `motion-reduce:animate-none` 또는 `motion-reduce:transition-none`을 함께 붙입니다.

---

## 6. 컴포넌트

### 6-1. 공통 컴포넌트 (`src/components/common`)

| 컴포넌트 | Props | 설명 |
|---|---|---|
| `Header` | `active`, `sub`, `crumbs`, `theme?` | 로고 · 주 메뉴 4탭 · 2뎁스 · 3뎁스 메뉴. `crumbs`는 `"프로그램 > 유아정규"` 형식, 데스크톱에서만 보임 |
| `Footer` | — | 진한 회색 바탕 회사 정보 · ISMS 배지 |
| `BottomNav` | `cta`, `ctaHref`, `theme?` | 하단 고정 바(센터찾기 연한 버튼 1 : 상담 CTA 1.5). `sticky bottom-0 z-20` 래퍼 안에 둠 |
| `SectionLabel` | `color`, `bg`, `size?: "md" \| "lg"` | 섹션 항목명 알약 라벨. md = 13→16px, lg = 16px 고정 |
| `SmartLink` | `href`, `className`, … | 내부 경로는 `next/link`, `#id`는 `<a>`. 데이터로 받은 링크에 사용 |
| `ProgramFaqSection` | 질문 목록 | 회색 띠 + 접이식 `<details>`, `Q.` / `A.` |
| `CheckIcon` · `CenterKindIcon` | — | 체크 표시 · 센터 유형 아이콘 |

### 6-2. 섹션 제목

두 가지 중 페이지 성격에 맞는 하나를 골라 **한 페이지 안에서는 섞지 않습니다**.

**A. 가운데 라벨형**: 과정 상세 · 단기특강

```tsx
<div className="text-center">
  <SectionLabel color={accent} bg={soft}>수업 내용</SectionLabel>
  <h2 className="mx-0 my-1.5 text-[24px] font-extrabold break-keep lg:text-[34px]" id="v-class">제목</h2>
  <p className="m-0 text-[14px] leading-[1.6] break-keep text-[#333333] lg:text-[18px]">설명</p>
</div>
```

**B. 왼쪽 타일 아이콘형**: 프로그램 소개 · 한우리선생님 · 수업상담 계열

```tsx
<h2 className="m-0 flex items-center gap-2.5 text-[22px] font-extrabold break-keep lg:gap-3 lg:text-[30px]" id="t-features">
  <TitleIcon kind="features" />  {/* 주황 타일 36→44px, 흰 선 아이콘 */}
  프로그램의 특징
</h2>
```

`TitleIcon` 종류: `features` · `how` · `who` · `where` · `start` · `results` · `guide` · `calendar`. 공용 래퍼는 `src/views/TeacherSpecial/sections/Title.tsx`의 `Title` · `Section` · `CARD`입니다.

**C. 점 제목(목록 페이지)**

```tsx
<h2 className="m-0 flex items-center gap-2 text-[20px] font-extrabold lg:text-[30px]">
  <span className="h-2 w-2 rounded-[50%] bg-[#F26522]" aria-hidden="true" />
  프로그램의 특징
</h2>
```

### 6-3. 버튼

| 종류 | 클래스 |
|---|---|
| 주 버튼(채움) | `inline-flex h-13 items-center justify-center rounded-[14px] bg-[#F26522] px-6 text-[16px] font-bold text-white no-underline lg:h-14` |
| 연한 버튼 | 바탕 `#FFF1E8` + 테두리 `#FFD3B8` + 글자 `#C2410C` |
| 카드 안 작은 버튼(알약) | `inline-flex h-10 items-center gap-1 rounded-full px-5 text-[14px] font-bold text-white no-underline transition-colors duration-300 lg:h-11 lg:px-6 lg:text-[15px]` |
| 단기특강 목록 버튼 | 위 + `bg-[#8C6E4A] hover:bg-[#6E5436]` (모든 카드 같은 색) |
| 배너 버튼 | 흰 바탕 둥근 버튼 + 주황 글자 |

- 버튼 문구 끝의 이동 표시는 `›`를 씁니다(예: `한글 상세보기 ›`).
- 페이지 이동은 `<Link>`/`SmartLink`, 동작은 `<button type="button">`을 씁니다.

### 6-4. 라벨 · 태그 (알약)

```tsx
{/* 채운 알약: 분야 */}
<span className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] leading-[1.5] font-extrabold lg:px-4.5 lg:py-2 lg:text-[16px]"
  style={{ background: accent, color: onAccent }}>한글</span>
{/* 흰 알약: 대상 */}
<span className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[13px] leading-[1.5] font-bold lg:px-4.5 lg:py-2 lg:text-[16px]"
  style={{ color: ink }}>초등</span>
```

순서는 **분야(채움) → 대상(흰색)** 입니다. 대상 표기는 `유아` · `초등` · `초·중등` · `중·고등` · `고등`처럼 가운뎃점(`·`)으로 묶습니다.

### 6-5. 카드

| 종류 | 클래스 · 스타일 | 용도 |
|---|---|---|
| 정보 카드(연한 살구) | `rounded-[18px] border border-solid border-[#FBE7DA] bg-[#FFF7F1]` | 안내 · 특징 |
| 흰 카드 | `rounded-[24px] border border-solid border-[#EEEEEE] bg-white` | 폼 묶음 · 안내 |
| 목록 링크 카드 | `rounded-[18px] border border-[#EFEFEF] bg-white p-5 lg:rounded-[24px] lg:p-8` | 특징 목록(번호 타일 + 제목 + 설명) |
| 과정 · 특강 카드 | 바탕 `soft`, 테두리 `1.5px solid ${accent}40`, `rounded-[22px] lg:rounded-[28px]`, 마우스오버 떠오름 | 과정 목록 · 단기특강 목록 |
| 세로형 번호 카드 | 흰 바탕 + `${accent}40` 테두리 + 큰 번호 `1`·`차시` → 짧은 구분선 → 제목 → 설명 | 수업 차시(`ClassSection`) |

카드 목록은 `<ul>`/`<ol>` + `m-0 grid list-none p-0`로 만들고, 같은 줄 카드 높이를 맞추려면 `<li className="flex">` 안에 `flex-auto` 카드를 넣습니다.

### 6-6. 폼

| 요소 | 규칙 |
|---|---|
| 묶음 | 흰 카드 + 머리 `• 제목 (필수)` |
| 입력칸 | `h-13 rounded-[12px]`, 바탕 `#F7F7F8`, 테두리 `#E4E4E4` |
| 동의 | 회색 상자 + "자세히보기" 모달 |
| 안내 | 파란 상자(`#EAF2FF` / `#2A4A80`) |
| 제출 | 꽉 찬 주황 버튼(`w-full`) |

### 6-7. 모달 · 시트

- 기본 `<dialog>`를 씁니다(Esc 닫기 · 포커스 가두기). 바깥 클릭 시 닫고, 열려 있는 동안 스크롤을 잠급니다.
- 그림자는 `shadow/overlay`, 모바일 시트는 `animate-sheet-up`으로 아래에서 올라옵니다.

---

## 7. 패턴

| 패턴 | 구성 |
|---|---|
| 살구 히어로 | `bg-[#FFEDE0] rounded-b-[32px]`, 데스크톱 글(왼쪽) · 사진(오른쪽) 1:1 |
| 단기특강 히어로 | 특강 `soft` 바탕 + 이미지 패턴(45° 회전, 불투명도 5%) |
| 이유 · 특징 줄 카드 | 흰 카드 안 1:1: 왼쪽 큰 주황 번호 · 제목 · 설명 / 오른쪽 연한 살구 그림 판 |
| 번호 단계 | 번호 동그라미 + 단계명, 데스크톱은 카드 사이 `›`, 마지막 단계만 주황 강조(선택) |
| 알약 목록 | 흰 `rounded-full` 알약에 짧은 항목 나열 |
| 신청 배너 | `brand/gradient` 카드 + 흰 글자 + 흰 둥근 버튼 + 옅은 흰 동그라미 장식 |
| FAQ | `ProgramFaqSection` (회색 띠 `#F5F5F7`) |
| 흐르는 카드 | `animate-marquee`, 목록을 두 번 이어 붙여 `-50%` 이동, 마우스오버 시 멈춤 |

---

## 8. 페이지 조립

```tsx
// src/views/<Page>/<Page>.tsx
<div className="flex min-h-screen w-full flex-col bg-white font-pretendard tracking-[-0.02em] text-[#1F1F1F]">
  <Header active="program" sub="초등정규" crumbs={"프로그램 > 초등정규"} />
  <main className="flex-[1_0_auto]">
    {/* sections/*Section.tsx */}
  </main>
  <Footer />
  <div className="sticky bottom-0 z-20">
    <BottomNav cta="초등정규 무료체험·상담신청" ctaHref="/consult" />
  </div>
</div>
```

- 루트 div 클래스는 모든 페이지에서 똑같이 씁니다. 기본 글자색 · 글꼴 · 자간이 여기서 정해집니다.
- 페이지 데이터는 `use<Page>.ts` 훅에 두고, 섹션은 `Pick<PageVals, ...>`로 필요한 값만 받습니다.
- 여러 라우트가 같은 화면을 쓰면 `src/components/templates/`의 템플릿 + 데이터 파일로 만듭니다.

---

## 9. 이미지 · 링크 · 접근성

| 항목 | 규칙 |
|---|---|
| 이미지 | `<img src="https://cdn.hanuribook.com/..." width height loading="lazy">`. `next/image` 사용 안 함 |
| 장식 이미지 · 아이콘 | `alt=""` + `aria-hidden="true"` |
| 로컬 에셋 | `src/assets/`에서 `import`(배포 하위 경로가 자동으로 붙음) |
| 내부 링크 | `next/link` 또는 `SmartLink` + `PATHS`(`src/routes.ts`). `<a href="/...">` 직접 사용 금지 |
| 자리표시 링크 | `href="#"` (AppShell이 동작을 막음) |
| 페이지 안 이동 | `href="#id"` (부드러운 스크롤) |
| 섹션 | `<section aria-labelledby="제목id">` 또는 `aria-label` |
| 목록 | 카드 묶음은 `<ul>`/`<ol>`, 순서가 있으면 `<ol>` |
| 대비 | 밝은 강조색(노랑 · 베이지 · 하늘) 위 글자는 `onAccent`, 흰 바탕 위 강조 글자는 `ink` 사용 |

---

## 10. 새 섹션 체크리스트

- [ ] 섹션 틀: `max-w-[1200px] px-5`, 위 여백 `pt-12 lg:pt-24`(첫 섹션 `pt-8 lg:pt-14`)
- [ ] 페이지 마지막 섹션이면 `pb-12 lg:pb-24`
- [ ] 제목 방식이 같은 페이지의 다른 섹션과 같음(라벨형 / 타일형)
- [ ] 브라우저 기본 여백 제거(`m-0`, `p-0`, `list-none`)
- [ ] 13~16px 글자의 데스크톱 크기를 확인했음(필요하면 `lg:text-[..]`)
- [ ] 색은 이 문서의 토큰 값 또는 데이터 테마(`accent`·`soft`·`ink`)에서 가져옴
- [ ] 한글 문장에 `break-keep`
- [ ] 움직임에 `motion-reduce:` 처리
- [ ] 이미지 `width`·`height`·`loading="lazy"`, 장식은 `alt=""` + `aria-hidden`
- [ ] 링크는 `PATHS` + `Link`/`SmartLink`
- [ ] `npm run typecheck` 통과

---

## 11. 참고 파일

| 내용 | 파일 |
|---|---|
| 글꼴 · 애니메이션 · 데스크톱 글자 확대 규칙 | `src/styles/globals.css` |
| 헤더 테마 색 | `src/components/common/Header/useHeader.ts` |
| 하단 바 테마 색 | `src/components/common/BottomNav/useBottomNav.ts` |
| 섹션 라벨 | `src/components/common/SectionLabel.tsx` |
| 타일 아이콘 | `src/views/Program/sections/TitleIcon.tsx` |
| 공용 제목 · 섹션 · 카드 | `src/views/TeacherSpecial/sections/Title.tsx` |
| 초등정규 · 초등심화 과정 색 | `src/views/ElementaryDetail/elementaryData.ts`, `src/views/AdvancedDetail/advancedData.ts` |
| 단기특강 테마 | `src/components/templates/SpecialDetail/specialData.ts`, `src/views/Special/useSpecial.ts` |
| 스크롤 등장 | `src/hooks/useScrollReveal.ts` |
| 라우트 | `src/routes.ts` |
