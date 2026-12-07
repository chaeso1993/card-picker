---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["app.js","styles.css"]
---

# 추천 화면 (index.html, 추천 탭)

Scope: 추천 탭 전체(입력 + 결과), 같은 세계를 내 카드·설정 탭에 공유. Mode: Operate.
Audience/job: 혼자 쓰는 사람이 계산대 앞에서 한 손으로, 3초 안에 꺼낼 카드를 안다.
Constraints: 기능·데이터·문구·업종 순서·기본값(공금·오프라인·국내·실물카드)·버튼색 #184e77·추천 보기를 눌러야 펼쳐지는 흐름 유지. 사용 내역 저장 금지(자주 쓰는 조건은 사용자가 직접 저장할 때만).
Memorable moment: 조건이 노선도의 역처럼 한 줄로 이어지고, 종착역에 카드 이름이 크게 뜬다.

## Direction contract

THESIS: 결제 조건은 노선 위의 역이다. 서울 지하철 노선도의 문법(노선 색, 역 점, 환승역, 노선 번호 원)을 빌려 입력을 한 줄 경로로 접는다. 모든 질문을 같은 크기의 회색 덩어리로 늘어놓는 설정 폼 배치를 거부한다.
OWN-WORLD: 차가운 안내판 회색 바탕(라이트 #eef1f4, 다크 #0e1217) 위 흰 패널. #184e77이 노선 색: 경로 선, 선택 상태, CTA. 카드마다 자기 색이 노선 색이 되어 순위 원(노선 번호 원)과 줄무늬로 쓰인다. 시스템 고딕, 굵은 숫자, 촘촘한 한 줄 행.
STORY: 열자마자 자주 쓰는 조건을 한 번 눌러 바로 결과를 보거나, 업종(환승역)만 고르고 추천 보기. 결과는 카드 이름이 먼저, 혜택 금액이 다음.
FIRST VIEWPORT: 위에 제목+처음부터, 자주 쓰는 조건 칩 줄(있을 때), 결과 또는 대기 카드, 그 아래 경로 패널: 왼쪽 세로 노선 선과 역 점, 돈/어디서/결제는 한 줄짜리 세그먼트, 업종은 큰 3열 버튼 격자의 환승역. 하단 고정 추천 보기.
FORM: 지하철 노선도, grounded list 3/7, seed:88f696a6de0de0da.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
