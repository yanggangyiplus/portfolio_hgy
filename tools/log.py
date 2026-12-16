#!/usr/bin/env python3
"""Claude Code 훅: 프롬프트와 파일 변경을 logs/ 에 날짜별로 남긴다. 실패해도 작업을 막지 않는다."""
import json
import os
import sys
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from redact import mask

ROOT = Path(os.environ.get("CLAUDE_PROJECT_DIR") or Path(__file__).resolve().parent.parent)


def append(rel, header, text):
    p = ROOT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    new = not p.exists()
    with p.open("a", encoding="utf-8") as f:
        if new:
            f.write(header)
        f.write(text)


def main():
    data = json.load(sys.stdin)
    now = datetime.now()
    day, t = now.strftime("%Y-%m-%d"), now.strftime("%H:%M")
    event = data.get("hook_event_name")

    if event == "UserPromptSubmit":
        append(
            f"logs/prompts/{day}.md",
            f"# 프롬프트 기록 {day}\n\n> 훅이 자동으로 남깁니다. 키 · 토큰 모양 문자열은 가려서 저장합니다.\n\n",
            f"## {t}\n\n{mask(data.get('prompt', '')).strip()}\n\n",
        )
    elif event == "PostToolUse":
        ti = data.get("tool_input") or {}
        fp = ti.get("file_path") or ti.get("notebook_path") or ""
        try:
            rel = str(Path(fp).resolve().relative_to(ROOT.resolve()))
        except ValueError:
            rel = fp
        if rel.startswith("logs/"):
            return
        append(
            f"logs/changes/{day}.md",
            f"# 파일 변경 기록 {day}\n\n| 시각 | 도구 | 파일 |\n| --- | --- | --- |\n",
            f"| {t} | {data.get('tool_name', '')} | `{rel}` |\n",
        )


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print(f"log hook skipped: {e}", file=sys.stderr)
    sys.exit(0)
