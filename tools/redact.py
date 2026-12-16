"""키 · 토큰 · 개인정보 모양 문자열 찾기/가리기. log.py 와 check.py 가 함께 쓴다."""
import re

PATTERNS = {
    "API 키(sk-)": r"sk-(?:ant-)?[A-Za-z0-9_-]{20,}",
    "GitHub 토큰": r"gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}",
    "AWS 키": r"AKIA[0-9A-Z]{16}",
    "Slack 토큰": r"xox[abprs]-[A-Za-z0-9-]{10,}",
    "JWT(Supabase 키 등)": r"eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}",
    "주민등록번호": r"(?<!\d)\d{6}-[1-4]\d{6}(?!\d)",
}
COMPILED = [(name, re.compile(p)) for name, p in PATTERNS.items()]


def find(text):
    return [(name, m.group()) for name, rx in COMPILED for m in rx.finditer(text)]


def mask(text):
    for name, rx in COMPILED:
        text = rx.sub(f"[가림:{name}]", text)
    return text
