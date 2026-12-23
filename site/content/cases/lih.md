# LIH Local Intelligence Hub

> 사이트 프로젝트 페이지 원고. 근거: 한가영-자료/한가영_포트폴리오.md 프로젝트 3, GitHub 저장소 정보. 이력서 내용이 보이는 답변 화면은 쓰지 않는다.
> 화면에 보이는 글에는 대시, 가운뎃점, 따옴표, 괄호를 쓰지 않는다.
> 2026-12-23 사용자 결정: 이 페이지는 케이스 순서 대신 포트폴리오 PDF의 구성을 따른다.

클라우드 없이 내 컴퓨터의 파일만으로 동작하는 RAG 기반 AI 작업 공간입니다. 해커톤에서 2명이 2025년 12월부터 2026년 3월까지 만들었습니다. RAG는 질문과 관련된 문서를 먼저 찾아 답의 근거로 쓰는 방식입니다.

## 요약

<div class="sum">
<div><span>WHY</span><b>Problem, Solution</b><p>클라우드에 올리기 어려운 문서와 코드, 메모가 PC 곳곳에 흩어지고, 결정의 근거는 채팅에 묻힙니다. 내 컴퓨터에서 색인을 만들고 RAG로 질문과 학습, 의사결정까지 한 작업 공간에서 처리하도록 설계했습니다.</p></div>
<div><span>HOW</span><b>Core RAG Pipeline</b><p>파일 변경을 감지해 내용을 읽고, 조각으로 나누고, 숫자 벡터로 바꿔 ChromaDB에 저장한 뒤, 질문과 가까운 조각을 찾아 FastAPI가 화면으로 흘려 보냅니다. 화면에는 스트리밍 답변과 중단, 출처 카드, 다시 색인하기, Ctrl+K 뜻 검색, 결정 근거 설명까지 연결했습니다.</p></div>
<div><span>RESULT</span><b>MVP / Next</b><p>아래 표의 네 가지입니다.</p></div>
</div>

| 태그 | 항목 | 설명 |
| --- | --- | --- |
| WHY | Privacy First | 내 컴퓨터에서 먼저 처리. OpenAI와 Ollama 중에서 골라 프라이버시와 성능 사이를 선택 |
| HOW | Grounded AI | 답변마다 파일 이름, 경로, 인용 부분, 점수를 표시 |
| RESULT | MVP Delivered | 색인과 검색을 맡는 핵심 부분을 MIT 라이선스로 완성. 파일 정리의 적용과 되돌리기는 상용 영역으로 분리 |
| Next | 개선 중 | 프로젝트와 내보내기 화면 연결, 세션 기록을 SQLite에 저장, Tauri 자동 빌드, 배포 강화 |

<ul class="roles">
<li>프라이머 해커톤 2인, Full-stack. Backend API, RAG, LLM, 배포 인프라 전담</li>
<li>요구사항 정의, 화면 설계, Core 인덱싱 엔진, API와 Tauri UI 연동</li>
<li>Local-first RAG Workspace</li>
</ul>

## 개요

근거와 함께 질문, 학습, 의사결정을 돕습니다.

![LIH 대시보드](/projects/lih/dash.jpg)

| 구분 | 내용 |
| --- | --- |
| 키워드 | Local-first, RAG Engine, Privacy Preservation, Token Streaming |
| 역할 | 2인 팀에서 Full-stack과 인프라를 맡음. 요구사항 정의와 화면 설계부터 Core 벡터 인덱싱 엔진, API와 Tauri UI 통합까지 수행 |
| 임팩트 | 문서와 구현의 차이를 점검해 다시 색인하기, 스트리밍, 전역 검색, 의사결정 설명까지 화면에 연결 |
| 스택 | FastAPI, ChromaDB, React와 TypeScript, Tauri |

## 문제, 해결 및 차별점

| 문제 | 내용 |
| --- | --- |
| Privacy 우려 | 민감한 문서와 공개하지 않은 코드는 외부 클라우드 AI 서비스에 올리기 어렵습니다 |
| 파편화된 자료 | PDF, 마크다운, 코드, 노트 파일이 PC 전체에 흩어져 한 번에 찾거나 다시 쓰기 어렵습니다 |
| 근거 소실 | 왜 이렇게 결정했는지에 대한 맥락과 근거가 채팅과 메모 속에 묻혀 사라집니다 |

**해결 방안.** 내 컴퓨터에서 문서를 벡터로 색인하고, RAG 기반으로 답변, 학습, 의사결정, 프로젝트 초안 생성을 하나의 작업 공간에서 처리합니다.

| 차별점 | 내용 |
| --- | --- |
| Privacy First, 100% 로컬 처리 | 기본 동작에서는 어떤 파일 데이터도 외부 서버로 보내지 않습니다 |
| Grounded AI, 명확한 소스 인용 | 모든 답변에 파일 이름, 경로, 인용 부분, 유사도 점수를 직접 보여 줍니다 |
| Modular Design, 5대 기능 모듈 | Knowledge, Study, Decisions, Projects, Organizer가 이어지는 모듈 구조 |
| Open Core License, 명확한 이중 구조 | 핵심 색인과 검색은 MIT, 파일 정리의 적용과 되돌리기는 상용으로 분리 |

## 핵심 기능

| 기능 | 내용 | 구성 |
| --- | --- | --- |
| Knowledge Assistant | RAG 기반으로 답하고 근거 출처 카드를 표시. 글자가 생기는 대로 보여 주고 중간에 멈출 수 있으며, 지정한 폴더 안에서만 찾을 수 있음 | 소스 인용 카드, SSE 스트리밍, 폴더 Scope 필터 |
| Ctrl+K Global Search | 단축키로 어디서나 부르는 뜻 검색. 파일 종류 필터, 검색 기록 저장, 자주 찾는 내용 즐겨찾기 | Cmd/Ctrl+K, 유사도 벡터 검색, 검색 히스토리 |
| Files & Indexing Engine | 폴더를 등록하면 뒤에서 색인하며 진행률을 표시. 손으로 다시 색인하기와 파일 변경 자동 동기화 | 백그라운드 스레드, 진행률 프로그레스, Watchdog Sync |
| Decisions & Organizer | 왜 이 결정을 내렸는지 관련 문서를 찾아 거꾸로 설명. 살펴보고 계획을 세우는 방식으로 파일 정리를 도움 | 의사결정 근거 추적, Scan & Plan, 오프라인 안전성 |

SSE는 서버가 답을 조금씩 화면으로 흘려 보내는 방식입니다.

![파일 연결과 색인 화면](/projects/lih/files.jpg)

## 기술 아키텍처 & 설계

| Local Files | Parser / Chunk | Embedder | VectorStore | FastAPI Core | React / Tauri |
| --- | --- | --- | --- | --- | --- |
| Watchdog 감지 | LangChain TextSplitter | sentence-transformers | ChromaDB Persist | RAG Service와 SSE | Desktop Workspace |

1. **Core 인덱싱 엔진 분리.** 색인과 검색 알고리즘을 기능 모듈과 완전히 나눠서, 나중에 웹이나 클리퍼 같은 다른 화면으로 넓히기 쉽게 설계했습니다.
2. **비동기 백그라운드와 UX.** 큰 파일을 색인하는 동안에도 화면이 멈추지 않도록 뒤에서 따로 처리하고, 답변은 SSE 스트리밍으로 연결했습니다.
3. **라이선스 경계 명확화.** 파일 정리의 적용과 되돌리기 코드를 독립 모듈로 나눠, MIT로 여는 영역과의 저작권 경계를 분명히 했습니다.

## 성과, 개선점 및 회고

| 핵심 MVP 구현 완료 | 일부 영속화, Export UI 개선 중 |
| --- | --- |
| 색인에서 벡터 검색, 모듈 화면까지 전 과정 구축 | 프로젝트 목록, 다시 만들기, JSON 내보내기는 서버 위주로 구현했고 화면은 임시 저장으로 연결 |
| 답변 스트리밍, 중단, 출처 카드 화면 완성 | 파일 정리 내보내기와 가져오기 화면의 시각화 작업 진행 중 |
| 뒤에서 도는 색인의 진행률 표시와 파일 변경 자동 동기화 | 메모리에만 두던 일부 세션 기록을 SQLite에 저장하도록 바꿀 계획 |
| Ctrl+K 전역 뜻 검색과 결정 이유 설명 기능 | Tauri 데스크톱 자동 빌드와 배포 과정 보강 필요 |

**회고.** 기획 문서에 완료라고 적힌 것과 실제 동작 사이의 차이를 하나씩 다시 점검하고 메운 과정이 시스템 전체의 완성도를 가장 크게 끌어올린 경험이었습니다.

## 링크
- GitHub: https://github.com/yanggangyiplus/LIH_Local_Intelligence_Hub
- 배포 주소: https://lihlocalintelligencehub.vercel.app
