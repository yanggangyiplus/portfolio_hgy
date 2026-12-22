# 한가영 포트폴리오 사이트

- 사이트: https://portfolio-hgy.vercel.app
- 직군: 개발, AI/ML 엔지니어 신입
- 한 줄 소개: 데이터를 직접 만들고, 모델을 학습시키고, 배포까지 끝내는 AI 엔지니어

## 만든 방법
Next.js 로 만들고 Vercel 에 배포했습니다. 배포는 사이트를 인터넷 주소로 올려 누구나 열 수 있게 하는 일입니다. 케이스 글은 `cases/` 의 마크다운 원고를 빌드할 때 사이트 안으로 복사해 페이지로 만듭니다. main 에 올리면 Vercel 이 자동으로 다시 배포합니다.

| 위치 | 내용 |
| --- | --- |
| `site/` | 사이트 코드. Vercel 루트 폴더 |
| `cases/` | 케이스 2개와 프로젝트 페이지 원고 |
| `brand/` | `brand.md` 나를 브랜드로, `DESIGN.md` 색과 글꼴 규칙 |
| `jd/` | 타겟 공고 5개와 역량 매트릭스 |
| `plan/` | 4차 최종 프로젝트 기획 |
| `docs/위임로그/한가영.md` | 위임 로그 |
| `prompts/` | 제출용으로 고른 프롬프트 |

## 케이스
1. Always with: https://portfolio-hgy.vercel.app/cases/always-with
2. SpaceLog: https://portfolio-hgy.vercel.app/cases/spacelog

## AI 사용 지도

| 부분 | 만든 도구 | 쓴 프롬프트와 스킬 | 사람이 결정한 것 |
| --- | --- | --- | --- |
| 공고와 역량 매트릭스 | Claude Code | `prompts/공고와역량.md` | 타겟 공고 5개, 증거로 넣을 경험 |
| 디자인 규칙 | Claude Code | `prompts/디자인.md`, `brand/DESIGN.md` | 참고 사이트, 색 3개, 케이스별 테마, 꼼지락 로고 |
| 첫 화면 | Claude Code | `prompts/첫화면.md` | 한 줄 소개, 강점 3개, 메인 사진과 슬라이드 간격, 화면 크기 |
| 케이스 글 | Claude Code | `prompts/케이스.md` | 케이스 2개 선택, 글 순서, 넣을 숫자와 뺄 내용 |
| 최종 프로젝트 기획 | Claude Code | `prompts/최종기획.md` | 만들 앱, 방향, 이름, 혼자 진행, 사용 제한 방식 |
| 개인정보와 배포 | Claude Code, Vercel | `prompts/개인정보와배포.md`, `/delegation-log` | 가릴 정보, 제출용 레포 분리, 얼굴 흐림 |
| 시연 영상 | Claude Code | `prompts/시연영상.md` | 설명 대본, 영상 길이, 안내 문구 위치, 장면 순서, 마지막 화면 |

- 프롬프트 정리는 `prompts/` 에 있습니다. 원본 기록은 공개하지 않습니다.
- AI 실수를 잡아 고친 사례는 `docs/위임로그/한가영.md` 의 ⑤ 칸에 있습니다.

## 폴더 구조
모듈마다 폴더 하나를 쓰고, 모듈끼리는 정해 둔 파일로만 주고받습니다. 자세한 표는 `CLAUDE.md` 에 있습니다.
