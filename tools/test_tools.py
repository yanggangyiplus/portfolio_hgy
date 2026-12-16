#!/usr/bin/env python3
"""tools/ 자체 점검: python3 tools/test_tools.py"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
from redact import find, mask

fake_key = "sk-" + "a1B2" * 6  # 이 파일 자체가 점검에 걸리지 않게 실행 중에 만든다
fake_rrn = "900101" + "-" + "1234567"
assert fake_key not in mask(f"key={fake_key}")
assert [k for k, _ in find(fake_rrn)] == ["주민등록번호"]
assert find("전화 010-1234-5678, 날짜 2026-12-23") == []

with tempfile.TemporaryDirectory() as tmp:
    env = {**os.environ, "CLAUDE_PROJECT_DIR": tmp}
    run = lambda script, data=None, *args: subprocess.run(
        [sys.executable, str(HERE / script), *args], input=json.dumps(data) if data else "",
        env=env, capture_output=True, text=True, check=True).stdout

    run("log.py", {"hook_event_name": "UserPromptSubmit", "prompt": f"첫 화면 만들어 줘 {fake_key}"})
    run("log.py", {"hook_event_name": "PostToolUse", "tool_name": "Write", "tool_input": {"file_path": f"{tmp}/brand/brand.md"}})
    run("log.py", {"hook_event_name": "PostToolUse", "tool_name": "Write", "tool_input": {"file_path": f"{tmp}/logs/x.md"}})
    prompts = next(Path(tmp, "logs/prompts").glob("*.md")).read_text(encoding="utf-8")
    changes = next(Path(tmp, "logs/changes").glob("*.md")).read_text(encoding="utf-8")
    assert "첫 화면 만들어 줘" in prompts and fake_key not in prompts
    assert "`brand/brand.md`" in changes and "logs/x.md" not in changes

    Path(tmp, "me.json").write_text('{"name": "테스트"}', encoding="utf-8")
    Path(tmp, "brand").mkdir(exist_ok=True)
    Path(tmp, "brand/brand.md").write_text("# 브랜드\n한 줄 소개: ___\n", encoding="utf-8")
    Path(tmp, "leak.md").write_text(fake_key, encoding="utf-8")
    out = run("check.py", None, "--brief")
    assert "brand.md(빈칸 1)" in out and "의심: 1건" in out, out
    assert "의심" in run("check.py") and Path(tmp, "logs/check/latest.md").exists()
    assert subprocess.run([sys.executable, str(HERE / "build.py")], env=env, capture_output=True).returncode == 1  # 키가 있으면 막힘

print("tools 점검 통과")
