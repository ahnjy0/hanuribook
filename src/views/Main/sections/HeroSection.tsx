import RotatingWords from "@/components/common/RotatingWords";

export default function HeroSection() {
  return (
    <section
      // 배경: 선형 그라데이션 #E6450F → #FF521A → #FF6633 (왼쪽 위 → 오른쪽 아래 사선)
      className="relative isolate overflow-hidden rounded-t-none rounded-b-[32px] bg-[linear-gradient(to_bottom_right,#E6450F_0%,#FF521A_50%,#FF6633_100%)] text-white"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        // 이미지 층 (배경이 투명한 PNG라 대부분 흐림 처리 없이 그대로 표시)
        // 모바일(~767px): 화면 너비 전체로 아래쪽에 깔고 (이미지 비율 1247:661 → 높이 53.01vw), 위쪽 그라데이션 없이 그대로 표시
        // 태블릿(md): 높이 220px(너비 415px)로 오른쪽 아래에 두고, 마스크 없이 이미지 전체를 그대로 표시
        // 데스크톱(lg): 섹션 높이 전체(최소 500px → 너비 약 943px)로 두되, 이미지 왼쪽 끝을 기준으로 배치
        //   이미지 영역 = 본문(최대 1200px)의 45% 지점 ~ 본문 오른쪽 끝. 화면 끝이 아니라 본문 오른쪽 끝에 맞춰
        //   넓은 모니터에서도 글과 함께 가운데에 묶여 보임
        //   그 영역 안에 이미지 전체가 잘리지 않게 들어가도록 맞추고(contain) 오른쪽 아래에 붙임
        //   이미지 왼쪽 끝 80px, 오른쪽 끝 60px을 살짝 투명하게 해서 책·책상 경계가 딱 끊겨 보이지 않게 함
        className="pointer-events-none absolute inset-0 -z-10 bg-no-repeat [background-image:url(https://cdn.hanuribook.com/img/hanuribook/kv_study.png)] [background-size:100%_auto] [background-position:center_bottom] [mask-repeat:no-repeat] md:[background-size:auto_220px] md:[background-position:right_bottom] lg:right-[max(0px,calc((100%_-_1200px)/2))] lg:left-[max(45%,calc((100%_-_1200px)/2_+_540px))] lg:[background-size:contain] lg:[background-position:right_bottom] lg:[mask-image:linear-gradient(90deg,transparent_0px,black_80px,black_calc(100%_-_60px),transparent_100%)] lg:[mask-size:100%_100%] lg:[mask-position:0_0]"
      />
      <div className="mx-auto my-0 box-border grid max-w-[1200px] grid-cols-1 items-center gap-7 px-5 pt-10 pb-[calc(53vw_-_12px)] md:pb-44 lg:min-h-[500px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:py-14">
        <div className="flex flex-col gap-4.5">
          <h1
            className="m-0 text-[28px] leading-[1.3] font-extrabold tracking-[-0.02em] lg:text-[44px]"
            id="hero-title"
          >
            {/* \ubc14\ub00c\ub294 \ub2e8\uc5b4(\uc77d\uae30\u00b7\ub9d0\ud558\uae30\u00b7\uc4f0\uae30)\ub9cc Pretendard, \uc544\ub798 \ubb38\uad6c\ub294 \uc0ac\uc774\ud2b8 \uc81c\ubaa9 \uc11c\uccb4(\ud559\uad50\uc548\uc2ec \uc54c\ub9bc\uc7a5) */}
            <RotatingWords
              words={["\uc77d\uae30", "\ub9d0\ud558\uae30", "\uc4f0\uae30"]}
              className="font-pretendard text-[38px] leading-[1.2] tracking-[-0.04em] text-[#FFE6A8] lg:text-[60px]"
            />
            <br />
            능력은
            <br />
            우리 아이의 인생
            <br />
            모든 페이지에 함께하기에
          </h1>
          <p className="m-0 text-[16px] leading-[1.6] text-[#FFF3EA]">
            한우리는 누구보다 깊이 연구하고,
            <br />
            오래 고민하고, 성실히 가르칩니다.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1.5" />
        </div>
      </div>
    </section>
  );
}
