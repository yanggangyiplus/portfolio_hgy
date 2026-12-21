#!/usr/bin/env python3
"""구글 드라이브에 올릴 제출 폴더를 만든다: submission/개인_이름/ (제출서.md + 문서 + 발표 자료 파일)."""
import shutil
import sys
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from check import ROOT, SLIDE_EXT, VIDEO_EXT, doc_status, files_in, load_me, secret_hits

COPY = ["brand/brand.md", "brand/DESIGN.md", "jd/역량매트릭스.md", "plan/최종기획.md"]


def reachable(url):
    try:
        with urllib.request.urlopen(url, timeout=8) as r:
            return r.status < 400
    except Exception:
        return False


def title(rel):
    p = ROOT / rel
    if p.exists():
        for line in p.read_text(encoding="utf-8").splitlines():
            if line.startswith("# "):
                return line[2:].strip()
    return "___"


def main():
    me = load_me()
    name = me.get("name")
    if not name:
        sys.exit("me.json 의 name 을 먼저 채워 주세요.")
    hits = secret_hits()
    if hits:
        print("키 · 개인정보 의심 문자열이 있어 제출 폴더를 만들지 않았습니다:")
        for f, k in hits:
            print(f"  - {f}: {k}")
        sys.exit(1)

    out = ROOT / "submission" / f"개인_{name}"
    out.mkdir(parents=True, exist_ok=True)
    copied = []
    # 드라이브 자동 확인은 파일 이름의 「위임」 을 찾으므로 위임 로그 사본은 이름을 바꿔 넣는다
    targets = [(rel, Path(rel).name) for rel in COPY] + [(f"docs/위임로그/{name}.md", f"위임로그_{name}.md")]
    for rel, dst in targets:
        if (ROOT / rel).exists():
            shutil.copy2(ROOT / rel, out / dst)
            copied.append(dst)
    slides, videos = files_in("presentation", SLIDE_EXT), files_in("presentation", VIDEO_EXT)
    for p in slides + videos:
        shutil.copy2(p, out / p.name)
        copied.append(p.name)

    status = {label: s for label, _, s in doc_status(me)}
    m = lambda ok: "⭕" if ok else "❌"
    v = lambda key: me.get(key) or "___"
    site_ok = bool(me.get("site_url")) and reachable(me["site_url"])
    case_ok = "⭕" in (status["케이스 1"], status["케이스 2"])
    video = me.get("video_url") or (f"폴더의 {videos[0].name}" if videos else "___")
    deck = me.get("slides_url") or (f"폴더의 {slides[0].name}" if slides else "___")

    form = f"""[개인] 3차 프로젝트 제출 — 이름: {name} · 직군: {v('role')}
1. 포트폴리오 사이트: {v('site_url')}
2. GitHub: {v('github_url')}
3. 케이스 2개: ① {title('cases/case-1.md')} ② {title('cases/case-2.md')}
4. 타겟 직무 · 공고 수: {v('target_job')} · {me.get('jd_count') or '___'}개
5. 최종 프로젝트 한 줄: {v('final_one_liner')} (채울 역량: {v('final_gap')})
6. 시연 영상: {video}
7. 발표 자료: {deck}
8. 통과 조건 — 배포 {m(site_ok)} · 케이스 1개 완성 {m(case_ok)} · 지어낸 내용 없음 ☐ · 위임 로그 {m(status['위임 로그'] == '⭕')} (둘러보기 참여는 12/23 오후 · 발표 뒤 확인)
9. 사이트 · 레포 · 영상에 키 · 토큰 · 개인정보 없음 확인 ☐ (레포 자동 점검 ⭕ · 영상은 직접 확인)
"""
    (out / "제출서.md").write_text(form, encoding="utf-8")
    print(f"만든 폴더: {out.relative_to(ROOT)}")
    print("넣은 파일: 제출서.md, " + ", ".join(copied))
    print(f"제출서 빈칸(___): {form.count('___')}개 · ☐ 는 직접 확인한 뒤 ⭕ 로 바꾸세요")


if __name__ == "__main__":
    main()
