// 첫 화면 문구는 brand/brand.md 에서 옮김. 바꿀 때는 brand.md 먼저.
// 화면에 보이는 글에는 대시, 가운뎃점, 따옴표, 괄호를 쓰지 않는다.
export const me = {
  name: "HAN GA YEONG",
  role: "AI / ML ENGINEER",
  oneLiner: "데이터를 직접 만들고, 모델을 학습시키고, 배포까지 끝내는 AI 엔지니어",
  strengths: [
    { title: "비전 모델 학습과 파인튜닝", proof: "딸기 수확 로봇에서 Box mAP@0.5 93.1%" },
    { title: "데이터 자동화", proof: "자동 라벨링으로 20,000장 중 87.62% 자동 승인" },
    { title: "서비스로 끝까지 배포", proof: "Cloud Run, Vercel, Render, 데스크톱 앱으로 배포" },
  ],
  email: "yanggangyiplus@gmail.com",
  github: "https://github.com/yanggangyiplus",
};

// 케이스 카드 (사이트 프로젝트 카드 3칸)
export const cases = [
  { slug: "always-with", file: "case-1.md", no: "01", title: "Always with", sub: "낙상을 알리고 안부를 나누는 가족 돌봄 웹앱", tag: "AI NATIVE CAREER CAMP 1차" },
  { slug: "spacelog", file: "case-2.md", no: "02", title: "SpaceLog", sub: "흩어진 기록을 내용으로 다시 찾는 서비스", tag: "AI NATIVE CAREER CAMP 2차" },
];

// 전체 프로젝트 아카이브. 근거: 한가영-자료 포트폴리오 프로젝트 리스트 · 이력서
// 분류는 2026-12-18 사용자 제안 기준. [확인 필요] 표시는 소속 과정 미확인.
export type Item = { name: string; period: string; desc: string; team: string; link?: string; caseSlug?: string };
export const archive: { group: string; period: string; items: Item[] }[] = [
  {
    group: "AI NATIVE CAREER CAMP", period: "2026.10 ~",
    items: [
      { name: "SpaceLog", period: "2026.11 ~ 12", team: "팀 4인", desc: "흩어진 기록을 한곳에 저장하고 내용으로 다시 찾는 개인 기록 서비스", caseSlug: "spacelog" },
      { name: "Always with", period: "2026.10 ~ 11", team: "개인", desc: "가족 소통과 포즈 추정 기반 낙상 알림을 묶은 가족 돌봄 웹앱", caseSlug: "always-with" },
    ],
  },
  {
    group: "ROBOTICS", period: "2026.04 ~ 06",
    items: [
      { name: "딸기 수확 로봇 시스템", period: "2026.04 ~ 06", team: "팀 4인", desc: "카메라로 딸기가 익었는지 판별하고 줄기를 잘라 수확하는 로봇 시스템", link: "https://github.com/yanggangyiplus/harvesting_robot_proj" },
    ],
  },
  {
    group: "AI PRODUCT PLANNING & DEVELOPMENT", period: "2025.08 ~ 2026.02",
    items: [
      { name: "Always_plan", period: "2025.12 ~ 2026.02", team: "팀 4인", desc: "음성과 사진을 일정으로 바꿔 가족 캘린더에 넣어 주는 서비스", link: "https://github.com/yanggangyiplus/FC_Main-project-2" },
      { name: "Auto-Blog-Studio", period: "2025.12", team: "팀 5인", desc: "뉴스 헤드라인을 모아 블로그 글을 쓰고 발행하는 과정을 자동화" },
      { name: "Real-time Weather Monitoring", period: "2025.11", team: "팀 4인", desc: "실시간 날씨 데이터를 모아 쌓이는 변화를 보여 주는 대시보드" },
      { name: "AI Image Detector", period: "2025.10 ~ 11", team: "팀 3인", desc: "CNN과 ViT를 비교 학습해 AI가 만든 가짜 이미지를 판별" },
    ],
  },
  {
    group: "PERSONAL PROJECT", period: "2025 ~",
    items: [
      { name: "MARS", period: "2026.01 ~ 03", team: "해커톤 2인", desc: "코드를 고친 의도와 영향 범위를 기억해 안전한 수정을 돕는 VSCode 확장" },
      { name: "LIH Local Intelligence Hub", period: "2025.12 ~ 2026.03", team: "해커톤 2인", desc: "파일을 클라우드에 올리지 않고 내 컴퓨터에서 정리하고 검색하는 AI 작업 공간", link: "https://github.com/yanggangyiplus/LIH_Local_Intelligence_Hub" },
      { name: "Coffee Roasting Tracker", period: "2025.08 ~ 11", team: "개인", desc: "센서 데이터로 로스팅 단계를 추적하고 배전도 분류 정확도를 72.1%에서 91.7%로 올림" },
      { name: "Social Sentiment Trend Monitor", period: "2025.09", team: "개인", desc: "소셜과 뉴스 글의 감정을 분석해 트렌드와 급변 구간을 보여 주는 서비스" },
      { name: "DHAN-Archive", period: "2025.09 ~ 12", team: "개인", desc: "디자이너 브랜드의 컬렉션과 이야기를 소개하는 Next.js 아카이브 사이트" },
    ],
  },
];
