// 첫 화면 문구 — brand/brand.md 에서 옮김. 바꿀 때는 brand.md 먼저.
export const me = {
  name: "HAN GA YEONG",
  role: "AI / ML ENGINEER",
  oneLiner: "데이터를 직접 만들고, 모델을 학습시키고, 배포까지 끝내는 AI 엔지니어",
  strengths: [
    { title: "비전 모델 학습 · 파인튜닝", proof: "딸기 수확 로봇 Box mAP@0.5 93.1%" },
    { title: "데이터 자동화", proof: "자동 라벨링 20,000장 중 87.62% 자동 승인" },
    { title: "서비스로 끝까지 배포", proof: "Cloud Run · Vercel · Render · 데스크톱 앱" },
  ],
  email: "yanggangyiplus@gmail.com",
  github: "https://github.com/yanggangyiplus",
};

// 케이스 카드 (사이트 프로젝트 카드 3칸)
export const cases = [
  { slug: "always-with", file: "case-1.md", no: "01", title: "Always with", sub: "포즈 추정 기반 낙상 알림 · 가족 돌봄 웹앱", tag: "AI NATIVE CAREER CAMP · 1차" },
  { slug: "spacelog", file: "case-2.md", no: "02", title: "SpaceLog", sub: "흩어진 기록을 내용으로 다시 찾는 서비스", tag: "AI NATIVE CAREER CAMP · 2차" },
];

// 전체 프로젝트 아카이브 — 근거: 한가영-자료 포트폴리오 프로젝트 리스트 · 이력서
// 분류는 2026-12-18 사용자 제안 기준. [확인 필요] 표시는 소속 과정 미확인.
export type Item = { name: string; period: string; desc: string; team: string; link?: string; caseSlug?: string };
export const archive: { group: string; period: string; items: Item[] }[] = [
  {
    group: "AI NATIVE CAREER CAMP", period: "2026.10 —",
    items: [
      { name: "SpaceLog", period: "2026.11 – 12", team: "팀 4인", desc: "흩어진 기록을 한곳에 저장하고 내용으로 다시 찾는 개인 기록 서비스", caseSlug: "spacelog" },
      { name: "Always with", period: "2026.10 – 11", team: "개인", desc: "가족 소통과 포즈 추정 기반 낙상 알림을 묶은 가족 돌봄 웹앱", caseSlug: "always-with" },
    ],
  },
  {
    group: "ROBOTICS", period: "2026.04 – 06",
    items: [
      { name: "딸기 수확 로봇 시스템", period: "2026.04 – 06", team: "팀 4인", desc: "비전으로 딸기 익음도를 판별하고 줄기를 잘라 수확하는 로봇 시스템", link: "https://github.com/yanggangyiplus/harvesting_robot_proj" },
    ],
  },
  {
    group: "AI PRODUCT PLANNING & DEVELOPMENT", period: "2025.08 – 2026.02",
    items: [
      { name: "Always_plan", period: "2025.12 – 2026.02", team: "팀 4인", desc: "음성 · 이미지를 일정으로 바꿔 가족 캘린더와 동기화하는 서비스", link: "https://github.com/yanggangyiplus/FC_Main-project-2" },
      { name: "Auto-Blog-Studio", period: "2025.12", team: "팀 5인", desc: "뉴스 헤드라인 수집부터 RAG 기반 블로그 글 작성 · 발행까지 자동화" },
      { name: "Real-time Weather Monitoring", period: "2025.11", team: "팀 4인", desc: "OpenWeatherMap API 실시간 날씨 수집 · 누적 데이터 시각화 대시보드" },
      { name: "AI Image Detector", period: "2025.10 – 11", team: "팀 3인", desc: "CNN 과 ViT 를 비교 학습해 AI 가 만든 가짜 이미지를 판별" },
    ],
  },
  {
    group: "PERSONAL PROJECT", period: "2025 —",
    items: [
      { name: "MARS", period: "2026.01 – 03", team: "해커톤 2인", desc: "코드 수정 의도와 영향 범위를 기억하는 RAG 기반 리팩터링 VSCode 확장" },
      { name: "LIH · Local Intelligence Hub", period: "2025.12 – 2026.03", team: "해커톤 2인", desc: "클라우드 업로드 없이 로컬 파일로 정리 · RAG 검색 · 학습", link: "https://github.com/yanggangyiplus/LIH_Local_Intelligence_Hub" },
      { name: "Coffee Roasting Tracker", period: "2025.08 – 11", team: "개인", desc: "센서 데이터로 로스팅 단계를 추적하고 배전도를 분류 (정확도 72.1% → 91.7%)" },
      { name: "Social Sentiment Trend Monitor", period: "2025.09", team: "개인", desc: "소셜 · 뉴스 텍스트 감정 분석과 시계열 트렌드 · 이상 변화 시각화" },
      { name: "DHAN-Archive", period: "2025.09 – 12", team: "개인", desc: "디자이너 브랜드 컬렉션 · 스토리를 소개하는 Next.js 아카이브 사이트" },
    ],
  },
];
