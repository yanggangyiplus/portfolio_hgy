import type { Metadata } from "next";
import { Unbounded, DM_Serif_Display, Gabarito } from "next/font/google";
import "./globals.css";
import LogoSecret from "./logo-secret";
import ThemeToggle from "./theme-toggle";

const display = Unbounded({ subsets: ["latin"], weight: ["700"], variable: "--font-display" });
// SpaceLog 케이스의 큰 숫자용 (발표 자료의 세리프 숫자)
const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"], variable: "--font-serif" });

// Always with 케이스 제목용 (앱에서 쓴 서체)
const gabarito = Gabarito({ subsets: ["latin"], weight: ["800"], variable: "--font-gabarito" });

export const metadata: Metadata = {
  title: "HAN GA YEONG | AI/ML Engineer",
  description: "데이터를 직접 만들고, 모델을 학습시키고, 배포까지 끝내는 AI 엔지니어",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning className={`${display.variable} ${serif.variable} ${gabarito.variable}`}>
      <head>
        {/* 화면이 그려지기 전에 저장해 둔 모드를 먼저 적용해 깜빡임을 막는다 */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}` }} />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
      </head>
      <body>{children}<LogoSecret /><ThemeToggle /></body>
    </html>
  );
}
