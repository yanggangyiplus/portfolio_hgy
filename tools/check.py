#!/usr/bin/env python3
"""3차 제출물 점검.
  python3 tools/check.py --brief   세션 시작 때 보이는 요약 (SessionStart 훅)
  python3 tools/check.py           전체 표를 출력하고 logs/check/latest.md 에 저장
"""
import json
import os
import sys
from datetime import date, datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from redact import find

ROOT = Path(os.environ.get("CLAUDE_PROJECT_DIR") or Path(__file__).resolve().parent.parent)
DEADLINE = datetime(2026, 12, 23, 9, 50)
SKIP_DIRS = {".git", "node_modules", ".next", ".vercel", "submission"}
TEXT_EXT = {".md", ".txt", ".json", ".js", ".jsx", ".ts", ".tsx", ".mjs", ".css", ".html", ".py", ".yml", ".yaml", ".toml"}
BLANKS = ("___", "[확인 필요]")
LINKS = [("site_url", "사이트 주소"), ("github_url", "GitHub 주소"), ("video_url", "시연 영상"), ("slides_url", "발표 자료")]
SLIDE_EXT, VIDEO_EXT = {".pdf", ".pptx", ".key"}, {".mp4", ".mov"}


def load_me():
    p = ROOT / "me.json"
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else {}


def docs(me):
    name = me.get("name") or "이름"
    return [
        ("brand.md", "brand/brand.md"),
        ("DESIGN.md", "brand/DESIGN.md"),
        ("역량 매트릭스", "jd/역량매트릭스.md"),
        ("최종 프로젝트 기획", "plan/최종기획.md"),
        ("케이스 1", "cases/case-1.md"),
        ("케이스 2", "cases/case-2.md"),
        ("위임 로그", f"docs/위임로그/{name}.md"),
        ("README", "README.md"),
    ]


def doc_status(me):
    out = []
    for label, rel in docs(me):
        p = ROOT / rel
        if not p.exists():
            out.append((label, rel, "없음"))
            continue
        n = sum(p.read_text(encoding="utf-8").count(b) for b in BLANKS)
        out.append((label, rel, "⭕" if n == 0 else f"빈칸 {n}"))
    return out


def files_in(folder, exts):
    d = ROOT / folder
    return sorted(p for p in d.glob("*") if p.suffix.lower() in exts) if d.exists() else []


def link_status(me):
    out = []
    for key, label in LINKS:
        ok = bool(me.get(key))
        if not ok and key == "video_url":
            ok = bool(files_in("presentation", VIDEO_EXT))
        if not ok and key == "slides_url":
            ok = bool(files_in("presentation", SLIDE_EXT))
        out.append((label, ok))
    return out


def secret_hits():
    hits = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for f in filenames:
            p = Path(dirpath) / f
            # .env* 는 .gitignore 로 레포에서 빠지므로 검사하지 않는다 (gitignore_ok 로 따로 확인)
            if f.startswith(".env") or p.suffix.lower() not in TEXT_EXT or p.stat().st_size > 1_000_000:
                continue
            try:
                text = p.read_text(encoding="utf-8")
            except (UnicodeDecodeError, OSError):
                continue
            hits += [(str(p.relative_to(ROOT)), kind) for kind, _ in find(text)]
    return hits


def gitignore_ok():
    p = ROOT / ".gitignore"
    return p.exists() and ".env" in p.read_text(encoding="utf-8")


def d_day():
    left = (DEADLINE.date() - date.today()).days
    return f"D-{left}" if left > 0 else ("오늘 마감" if left == 0 else "마감 지남")


def brief(me):
    todo = [f"{label}({s})" for label, _, s in doc_status(me) if s != "⭕"]
    links = [label for label, ok in link_status(me) if not ok]
    hits = secret_hits()
    lines = [f"[3차 제출 점검] 마감 12/23(수) 09:50 · {d_day()}"]
    if not me.get("name"):
        lines.append("- me.json 에 이름 · 직군을 먼저 적어 주세요")
    lines.append("- 남은 문서: " + (", ".join(todo) or "없음"))
    lines.append("- 비어 있는 링크: " + (", ".join(links) or "없음"))
    lines.append(f"- 키 · 개인정보 의심: {len(hits)}건" + (" (/submit 으로 위치 확인)" if hits else ""))
    if not gitignore_ok():
        lines.append("- .gitignore 에 .env 가 없습니다")
    return "\n".join(lines)


def full(me):
    rows = "\n".join(f"| {label} | `{rel}` | {s} |" for label, rel, s in doc_status(me))
    links = "\n".join(f"| {label} | {'⭕' if ok else '❌'} |" for label, ok in link_status(me))
    hits = secret_hits()
    hit_rows = "\n".join(f"| `{f}` | {k} |" for f, k in hits) or "| 없음 | |"
    text = f"""# 3차 제출 점검 — {datetime.now():%Y-%m-%d %H:%M} · {d_day()}

## 문서 (빈칸 = `___` 또는 `[확인 필요]` 개수)
| 제출물 | 파일 | 상태 |
| --- | --- | --- |
{rows}

## 링크 · 파일 (me.json 또는 presentation/ 폴더)
| 항목 | 상태 |
| --- | --- |
{links}

## 키 · 토큰 · 개인정보 의심
| 파일 | 종류 |
| --- | --- |
{hit_rows}

.gitignore 에 .env: {'⭕' if gitignore_ok() else '❌'}

## 사람이 확인할 것 (자동으로 못 봄)
- [ ] 휴대폰에서 사이트가 깨지지 않음
- [ ] 지어낸 숫자 · 경험 없음
- [ ] 시연 영상에 키 · 개인정보가 안 보임
- [ ] 둘러보기 5개 이상 · 내 스레드 질문 모두 답변 (`review/둘러보기.md`)
"""
    out = ROOT / "logs/check/latest.md"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(text, encoding="utf-8")
    return text


if __name__ == "__main__":
    me = load_me()
    if "--brief" in sys.argv:
        try:
            print(brief(me))
        except Exception as e:  # 훅이 세션 시작을 막지 않게
            print(f"[3차 제출 점검] 건너뜀: {e}")
    else:
        print(full(me))
