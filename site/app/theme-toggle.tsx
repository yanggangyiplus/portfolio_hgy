"use client";

// 다크와 라이트를 바꾸고 고른 값을 브라우저에 기억한다. 글자는 CSS 가 모드에 맞춰 바꾼다
export default function ThemeToggle() {
  const flip = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button type="button" className="mode" onClick={flip} aria-label="다크 모드와 라이트 모드 바꾸기">
      <span className="to-light">LIGHT</span><span className="to-dark">DARK</span>
    </button>
  );
}
