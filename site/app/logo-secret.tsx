"use client";
import { useEffect } from "react";

// 맨 위 HGY 를 빠르게 세 번 누르면 관리자 화면으로 간다. 모든 페이지의 .logo 에 한 번에 건다
export default function LogoSecret() {
  useEffect(() => {
    const on = (e: MouseEvent) => {
      if (e.detail === 3 && (e.target as Element).closest?.(".logo")) location.href = "/admin";
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);
  return null;
}
