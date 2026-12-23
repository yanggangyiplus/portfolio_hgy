# Always_plan

> 사이트 프로젝트 페이지 원고. 근거: 한가영-자료/한가영_포트폴리오.md 프로젝트 2. 팀원 실명과 이메일이 보이는 화면은 쓰지 않는다.
> 화면에 보이는 글에는 대시, 가운뎃점, 따옴표, 괄호를 쓰지 않는다.
> 2026-12-23 사용자 결정: 이 페이지는 케이스 순서 대신 포트폴리오 PDF의 구성을 따른다.

가족 구성원들의 일정을 한곳에서 관리하는 통합 일정 관리 서비스입니다. 4명이 팀으로 2025년 12월부터 2026년 2월까지 만들었습니다.

## 요약

<div class="sum">
<div><span>WHY</span><b>Problem, Solution</b><p>가족 일정은 말로 전해 듣거나, 가정통신문에 적혀 오거나, 각자의 캘린더에 흩어져 있어서 넣고 공유하는 데 손이 많이 갑니다. 여러 방식의 입력과 LLM 구조화, 외부 캘린더 동기화를 한 서비스 흐름으로 묶었습니다.</p></div>
<div><span>HOW</span><b>Core Pipeline</b><p>음성, 사진, 직접 입력을 받아 Gemini 2.5 Flash가 JSON으로 뽑고, FastAPI 서버가 검증해 Cloud SQL에 저장한 뒤, 구글 캘린더와 양쪽으로 동기화하고 알림을 보냅니다. JSON은 프로그램이 읽기 쉬운 정해진 데이터 형식입니다.</p></div>
<div><span>RESULT</span><b>핵심 성과</b><p>아래 표의 네 가지입니다.</p></div>
</div>

| 태그 | 항목 | 설명 |
| --- | --- | --- |
| 자동 | 멀티모달 AI | 음성과 사진에서 나온 형식 없는 글에서 일시, 카테고리, 장소를 JSON으로 구조화. 정규식과 대체 처리로 안정화 |
| 구글 | 동기화와 알림 | 구글 캘린더 가져오기, 내보내기, 중복 방지. 웹훅으로 실시간 반영, 이메일과 브라우저 알림 |
| 공유 | 가족 일정 협업 | 멤버별 이모지와 색 필터, 맡을 사람 지정, 그룹 단위 일정 관리 |
| 배포 | 멀티플랫폼 | Firebase 웹과 Capacitor 안드로이드, Cloud Run 서버까지 실제로 쓸 수 있게 배포 |

웹훅은 변경이 생기면 상대 서버가 먼저 알려 주는 방식입니다.

<ul class="roles">
<li>PM, 음성과 사진을 LLM으로 JSON으로 바꾸는 파이프라인</li>
<li>Google Calendar 양방향 동기화, Webhook, 알림</li>
<li>Cloud Run, Firebase 배포, Capacitor Android 패키징</li>
</ul>

## 개요

음성 인식, 사진 글자 인식, 구글 캘린더 연동 같은 AI 기술을 써서 사용자가 쉽고 빠르게 일정을 넣고 관리할 수 있게 돕습니다.

**Main Point**

| 기능 | 내용 |
| --- | --- |
| 1. STT 음성 입력 | Gemini 2.5 Flash로 말을 분석해 날짜, 시간, 카테고리, 장소를 자동으로 추출 |
| 2. OCR 이미지 인식 | 가정통신문이나 영수증을 찍으면 일정 정보를 글자로 추출 |
| 3. Google Calendar 양방향 동기화 | 가져오기, 내보내기, 한꺼번에 동기화, 일정 만들기와 고치기, 지우기 |
| 4. 가족 구성원 일정 관리 | 이모지와 색 필터, 일정 맡기기와 묶기 |

STT는 말을 글로 바꾸는 기술이고, OCR은 사진 속 글자를 읽는 기술입니다.

## Project 초기 기획

프로젝트 기획부터 개발까지 기획서, 요구사항 정의서, 기능명세서, 화면설계서를 단계별로 만들었습니다.

<div class="pair">

![요구사항 정의서](/projects/always-plan/req.jpg)

![기능명세서](/projects/always-plan/spec.jpg)

</div>

*왼쪽은 요구사항 정의서, 오른쪽은 기능명세서*

## 파이프라인

| 단계 | 내용 |
| --- | --- |
| 멀티모달 입력 접수 | 음성은 오늘 오후 3시에 소아과 예약해줘처럼 말하면 마이크 소리를 보냅니다. 사진은 가정통신문, 영수증, 약 봉투를 올립니다. 글로 직접 넣을 수도 있습니다 |
| AI 엔지니어링 및 일정 구조화 | Gemini 2.5 Flash가 소리와 사진을 분석해 글로 바꾸고, 그 글에서 제목, 날짜, 시작과 끝 시간, 카테고리, 장소를 JSON으로 자동 추출 |
| 데이터 저장 및 가족 구성원 할당 | 일정을 맡을 가족을 지정하고 그룹 일정을 만듭니다. FastAPI 서버가 검증한 뒤 Cloud SQL PostgreSQL에 저장 |
| 외부 캘린더 연동 및 실시간 알림 | Google Calendar API로 양쪽 동기화와 중복 등록 방지. 일정 시작 전 정한 시각에 이메일, 브라우저 알림, 휴대폰 푸시를 자동 발송 |

**구성요소별 기술 스택 및 역할 매핑**

| 구분 | 주요 기술 스택 | 핵심 역할 및 기능 |
| --- | --- | --- |
| 프론트엔드 | React 18, Vite, Axios | 음성과 사진 받기, 화면 응답 처리, Firebase Hosting |
| AI 레이어 | Google Gemini 2.5 Flash | 음성과 사진 처리, 문맥 분석, 일정 JSON 추출 |
| 백엔드 | FastAPI, SQLAlchemy | API 통신, JWT 인증, 데이터 검증, GCP Cloud Run |
| 데이터베이스 | Cloud SQL PostgreSQL | 일정, 가족 구성원 관계, 알림 설정 데이터 관리 |
| 외부 연동 | Google Calendar API | OAuth 2.0 인증으로 일정을 만들고 고치고 지우며 양쪽 동기화 |

## 핵심 기능

<div class="features">
<div class="feature"><img src="/projects/always-plan/stt.jpg" alt="음성으로 일정 넣기 화면" /><h3>STT 음성 입력</h3><p>오늘 오후 3시에 소아과 예약처럼 말하면 날짜, 시간, 카테고리, 장소를 알아서 채웁니다.</p></div>
<div class="feature"><img src="/projects/always-plan/ocr.jpg" alt="사진으로 일정 넣기 화면" /><h3>OCR 이미지 인식</h3><p>가정통신문이나 영수증, 약 봉투를 찍으면 글자를 읽어 일정으로 바꿉니다.</p></div>
<div class="feature"><img src="/projects/always-plan/gcal.jpg" alt="구글 캘린더 연동 화면" /><h3>구글 캘린더 동기화</h3><p>구글 캘린더 일정을 가져오고, 앱 일정을 내보냅니다. 같은 일정이 두 번 들어가지 않게 막습니다.</p></div>
<div class="feature"><img src="/projects/always-plan/member.jpg" alt="가족 멤버 추가 화면" /><h3>가족 구성원 일정 관리</h3><p>가족마다 이모지와 색을 정하고, 일정을 맡을 사람을 지정해 함께 봅니다.</p></div>
</div>

## 링크
- GitHub: https://github.com/yanggangyiplus/FC_Main-project-2
