#!/usr/bin/env python3
"""첫 화면 대표 이미지: 딸기 수확 로봇의 실제 분할 결과(c14_straw.png)를 흑백 점(하프톤)으로 다시 그린다. 원본 비율 그대로.
DESIGN.md 의 3색(#000 · #FFF · #8A8A8A)만 쓴다. 사용: python3 brand/hero/make_hero.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "한가영-자료/portfolio_images/c14_straw.png"
OUT = Path(__file__).with_name("hero.png")
W, H, STEP = 2000, 794, 10  # 원본 비율(약 2.5:1), 점 간격(px)

from PIL import ImageChops
rgb = Image.open(SRC).convert("RGB")
src = ImageChops.lighter(ImageChops.lighter(*rgb.split()[:2]), rgb.split()[2])  # 가장 밝은 채널 — 빨간 딸기가 어둡게 죽지 않게
src = src.resize((W, H), Image.LANCZOS)
src = ImageOps.autocontrast(src, cutoff=2)

img = Image.new("RGB", (W, H), "#000000")
d = ImageDraw.Draw(img)
px = src.load()
for y in range(STEP // 2, H, STEP):
    for x in range(STEP // 2, W, STEP):
        v = px[x, y] / 255
        r = v * STEP * 0.48
        if r < 0.8:
            continue
        d.ellipse((x - r, y - r, x + r, y + r), fill="#FFFFFF" if v > 0.55 else "#8A8A8A")

# 카메라가 보는 느낌: 가는 격자 + 모서리 괄호
for gx in range(0, W, W // 8):
    d.line((gx, 0, gx, H), fill="#8A8A8A", width=1)
for gy in range(0, H, H // 6):
    d.line((0, gy, W, gy), fill="#8A8A8A", width=1)
L = 40
for (x0, y0, x1, y1) in [(24, 24, W - 24, H - 24)]:
    for cx, cy, sx, sy in [(x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)]:
        d.line((cx, cy, cx + L * sx, cy), fill="#FFFFFF", width=3)
        d.line((cx, cy, cx, cy + L * sy), fill="#FFFFFF", width=3)

img.save(OUT, optimize=True)
assert OUT.stat().st_size > 10_000 and Image.open(OUT).size == (W, H)
print(OUT.relative_to(ROOT), OUT.stat().st_size // 1024, "KB")
