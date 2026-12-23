// 첫 화면 문구는 brand/brand.md 에서 옮김. 바꿀 때는 brand.md 먼저.
// 화면에 보이는 글에는 대시, 가운뎃점, 따옴표, 괄호를 쓰지 않는다.
export const me = {
  name: "HAN GA YEONG",
  role: "AI / ML ENGINEER",
  oneLiner: "데이터를 직접 만들고, \n모델을 학습시키고,\n배포까지 끝내는 AI 엔지니어",
  strengths: [
    { title: "비전 모델 학습과 파인튜닝", proof: "딸기 수확 로봇에서 Box mAP@0.5 93.1%" },
    { title: "데이터 자동화", proof: "자동 라벨링으로 20,000장 중 87.62% 자동 승인" },
    { title: "서비스로 끝까지 배포", proof: "Cloud Run, Vercel, Render, 데스크톱 앱으로 배포" },
  ],
  email: "yanggangyiplus@gmail.com",
  github: "https://github.com/yanggangyiplus",
};

// 케이스 카드. theme 이 있으면 케이스 페이지가 그 프로젝트 발표 자료의 테마를 따른다
export const cases: { slug: string; file: string; no: string; title: string; sub: string; tag: string; theme?: string; tagline?: string; extra?: boolean; thumb?: string }[] = [
  { slug: "always-with", file: "case-1.md", no: "01", title: "Always with", sub: "낙상을 알리고 안부를 나누는 가족 돌봄 웹앱", tag: "AI NATIVE CAREER CAMP 1차", theme: "always", tagline: "언제 어디서나 서로 돌보는 가족", thumb: "/thumbs/always-with.jpg" },
  { slug: "spacelog", file: "case-2.md", no: "02", title: "SpaceLog", sub: "흩어진 기록을 내용으로 다시 찾는 서비스", tag: "AI NATIVE CAREER CAMP 2차", theme: "spacelog", tagline: "기억나는 대로 꺼내 쓰는, 나만의 기록 우주", thumb: "/thumbs/spacelog.jpg" },
  { slug: "final", file: "final.md", no: "03", title: "GGomjirak", sub: "실제 교구 없이 머리를 쓰고, 막히면 AI 선생님이 질문으로 이끄는 아이 교구 앱(진행중)", tag: "AI NATIVE CAREER CAMP 4차 기획", theme: "ggom", thumb: "/thumbs/final.jpg" },
  // extra: Work 카드에는 안 나오고 Archive 에서만 들어가는 프로젝트 페이지
  { slug: "robot", file: "robot.md", no: "", title: "딸기 수확 로봇 시스템", sub: "", tag: "ROBOTICS", theme: "robot", extra: true },
  { slug: "always-plan", file: "always-plan.md", no: "", title: "Always_plan", sub: "", tag: "AI PRODUCT PLANNING & DEVELOPMENT", theme: "plain", extra: true },
  { slug: "lih", file: "lih.md", no: "", title: "LIH Local Intelligence Hub", sub: "", tag: "PERSONAL PROJECT", theme: "plain", extra: true },
];

// 전체 프로젝트 아카이브. 근거: 한가영-자료 포트폴리오 프로젝트 리스트 · 이력서
// 분류는 2026-12-18 사용자 제안 기준. [확인 필요] 표시는 소속 과정 미확인.
export type Item = { name: string; period: string; desc: string; team: string; link?: string; caseSlug?: string };
export const archive: { group: string; period: string; items: Item[] }[] = [
  {
    group: "AI NATIVE CAREER CAMP", period: "2026.10 ~",
    items: [
      { name: "GGomjirak", period: "2026.12 ~ 기획", team: "개인", desc: "실제 교구 없이 머리를 쓰고, 막히면 AI 선생님이 질문으로 이끄는 아이 교구 앱", caseSlug: "final" },
      { name: "SpaceLog", period: "2026.11 ~ 12", team: "팀 4인", desc: "흩어진 기록을 한곳에 저장하고 내용으로 다시 찾는 개인 기록 서비스", caseSlug: "spacelog" },
      { name: "Always with", period: "2026.10 ~ 11", team: "개인", desc: "가족 소통과 포즈 추정 기반 낙상 알림을 묶은 가족 돌봄 웹앱", caseSlug: "always-with" },
    ],
  },
  {
    group: "ROBOTICS", period: "2026.04 ~ 06",
    items: [
      { name: "딸기 수확 로봇 시스템", period: "2026.04 ~ 06", team: "팀 4인", desc: "카메라로 딸기가 익었는지 판별하고 줄기를 잘라 수확하는 로봇 시스템", link: "https://github.com/yanggangyiplus/harvesting_robot_proj", caseSlug: "robot" },
    ],
  },
  {
    group: "AI PRODUCT PLANNING & DEVELOPMENT", period: "2025.08 ~ 2026.02",
    items: [
      { name: "Always_plan", period: "2025.12 ~ 2026.02", team: "팀 4인", desc: "음성과 사진을 일정으로 바꿔 가족 캘린더에 넣어 주는 서비스", link: "https://github.com/yanggangyiplus/FC_Main-project-2", caseSlug: "always-plan" },
      { name: "Auto-Blog-Studio", period: "2025.12", team: "팀 5인", desc: "뉴스 헤드라인을 모아 블로그 글을 쓰고 발행하는 과정을 자동화" },
      { name: "Real-time Weather Monitoring", period: "2025.11", team: "팀 4인", desc: "실시간 날씨 데이터를 모아 쌓이는 변화를 보여 주는 대시보드" },
      { name: "AI Image Detector", period: "2025.10 ~ 11", team: "팀 3인", desc: "CNN과 ViT를 비교 학습해 AI가 만든 가짜 이미지를 판별" },
    ],
  },
  {
    group: "PERSONAL PROJECT", period: "2025 ~",
    items: [
      { name: "MARS", period: "2026.01 ~ 03", team: "해커톤 2인", desc: "코드를 고친 의도와 영향 범위를 기억해 안전한 수정을 돕는 VSCode 확장" },
      { name: "LIH Local Intelligence Hub", period: "2025.12 ~ 2026.03", team: "해커톤 2인", desc: "파일을 클라우드에 올리지 않고 내 컴퓨터에서 정리하고 검색하는 AI 작업 공간", link: "https://github.com/yanggangyiplus/LIH_Local_Intelligence_Hub", caseSlug: "lih" },
      { name: "Coffee Roasting Tracker", period: "2025.08 ~ 11", team: "개인", desc: "센서 데이터로 로스팅 단계를 추적하고 배전도 분류 정확도를 72.1%에서 91.7%로 올림" },
      { name: "Social Sentiment Trend Monitor", period: "2025.09", team: "개인", desc: "소셜과 뉴스 글의 감정을 분석해 트렌드와 급변 구간을 보여 주는 서비스" },
      { name: "DHAN-Archive", period: "2025.09 ~ 12", team: "개인", desc: "디자이너 브랜드의 컬렉션과 이야기를 소개하는 Next.js 아카이브 사이트" },
    ],
  },
];

// About 페이지. 근거: 한가영-자료 이력서. 공개 연락처는 이메일과 GitHub만, 전화 · 생년월일 · 주소는 넣지 않는다.
export type Line = { period: string; title: string; org?: string; note?: string };
export const profile = {
  nameKo: "한가영",
  intro: [
    "패션디자인을 전공하고 카페와 스터디카페를 직접 창업해 운영했습니다. 매장에서는 판매 데이터를 보고 인력 배치와 재고를 정했습니다.",
    "2025년부터 AI 부트캠프와 로보틱스 과정에서 비전 모델 학습부터 서비스 배포까지 직접 해 왔습니다. 지금은 원티드 AI 네이티브 커리어 캠프에 참여하고 있습니다.",
  ],
  career: [
    { period: "2026.10 ~ 2027.01 예정", title: "AI 네이티브 커리어 캠프 2기", org: "원티드랩", note: "수강 중. Always with, SpaceLog 프로젝트" },
    { period: "2026.04 ~ 2026.06", title: "K-Digital Training 로보틱스 심화캠프 6기", org: "패스트캠퍼스", note: "수료생 추천서. 카메라 캘리브레이션부터 3D 좌표 변환까지 구현" },
    { period: "2025.08 ~ 2026.02", title: "K-Digital Training AI 부트캠프 18기", org: "패스트캠퍼스", note: "우수 수료생. AI 서비스 기획부터 개발, 배포까지" },
    { period: "2022.11 ~ 2023.07", title: "카페 더홀트 대표", note: "판매 데이터로 인력 배치와 재고를 관리하고 브랜딩을 맡음" },
    { period: "2021.10 ~ 2022.10", title: "스터디카페 더파고 백양점 대표", note: "창업과 초기 운영 매뉴얼, 시장 조사로 가격 정책을 세움" },
  ] as Line[],
  education: [
    { period: "2020.03 ~ 2025.02", title: "RASARA FASHION DESIGN INSTITUTE", note: "패션디자인학과, 학점 3.73 / 4.5" },
    { period: "2016.10 ~ 2019.06", title: "International Schools of North America", note: "Distinguished Honor" },
  ] as Line[],
  languages: [
    { period: "2026.01", title: "OPIc IH", note: "영어로 실무 소통 가능" },
    { period: "", title: "프랑스어 중상", note: "프랑스 국제학교 3년, 기본 회화와 독해" },
  ] as Line[],
  skills: [
    { title: "언어", note: "Python, SQL, TypeScript" },
    { title: "모델과 비전", note: "PyTorch, scikit-learn, OpenCV, YOLO, SAM 3" },
    { title: "로보틱스", note: "ROS 2, RealSense, Isaac Sim" },
    { title: "LLM", note: "OpenAI, Claude, Gemini, Ollama, ChromaDB" },
    { title: "서버와 배포", note: "FastAPI, PostgreSQL, SQLite, Docker, Cloud Run, Firebase, Vercel, Render, Supabase" },
    { title: "AI 개발 도구", note: "Claude Code로 개발하고 위임 로그를 남깁니다" },
  ],
};
