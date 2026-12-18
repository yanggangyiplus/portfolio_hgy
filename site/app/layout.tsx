import type { Metadata } from "next";
import { Unbounded, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const display = Unbounded({ subsets: ["latin"], weight: ["700"], variable: "--font-display" });
// SpaceLog 케이스의 큰 숫자용 (발표 자료의 세리프 숫자)
const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "HAN GA YEONG | AI/ML Engineer",
  description: "데이터를 직접 만들고, 모델을 학습시키고, 배포까지 끝내는 AI 엔지니어",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${display.variable} ${serif.variable}`}>
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
