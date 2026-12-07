---
name: 카드 추천
description: 계산대 앞에서 꺼낼 카드를 3초 안에 알려주는 개인용 앱
colors:
  route-blue: "#184e77"
  route-blue-dark-rail: "#5b9bcc"
  sign-grey: "#eef1f4"
  panel: "#ffffff"
  ink: "#101418"
  sub: "#5b6470"
  line: "#dde2e8"
  rail-off: "#c9d0d8"
  warn: "#9a4a0b"
  warn-bg: "#fff1de"
  night-ground: "#0e1217"
  night-panel: "#171d24"
  night-ink: "#eef1f4"
typography:
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Pretendard, Noto Sans KR, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  card-name:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Pretendard, Noto Sans KR, sans-serif"
    fontSize: "25px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Pretendard, Noto Sans KR, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  station-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Pretendard, Noto Sans KR, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  control: "12px"
  card-face: "14px"
  panel: "22px"
  pill: "99px"
spacing:
  gutter: "16px"
  stop: "12px"
  gap: "8px"
components:
  button-primary:
    backgroundColor: "{colors.route-blue}"
    textColor: "{colors.panel}"
    rounded: "{rounded.control}"
    height: "54px"
  segment-selected:
    backgroundColor: "{colors.route-blue}"
    textColor: "{colors.panel}"
    rounded: "{rounded.control}"
    height: "42px"
  category-button:
    backgroundColor: "{colors.sign-grey}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "50px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
---

# Design System: 카드 추천

## Overview
결제 조건은 노선 위의 역이다. 서울 지하철 노선도의 문법(노선 색, 역 점, 환승역, 노선 번호 원)을 빌려 조건 입력을 한 줄 경로로 접고, 결과에서는 꺼낼 카드의 얼굴과 이름을 먼저 보여준다. 계산대 앞에서 한 손으로 쓰는 화면이라, 세계는 색과 밀도와 한 가지 시그니처(노선)만 빌리고 컨트롤은 모두 익숙한 세그먼트, 버튼, 입력칸이다.

## Colors
### Primary
- **노선 파랑 (#184e77)**: 선택 상태, 추천 보기 버튼, 경로 선, 자주 쓰는 조건 테두리. 다크 모드의 경로 선과 탭 강조만 #5b9bcc로 밝힌다(어두운 패널에서 대비 확보).
### Neutral
- **안내판 회색 (#eef1f4)** 바탕 위에 **흰 패널(#ffffff)**. 다크는 #0e1217 바탕, #171d24 패널.
- 본문 #101418, 보조 글자 #5b6470, 구분선 #dde2e8, 아직 안 지난 역 #c9d0d8.
### Named Rules
- **카드 색이 노선 색**: 각 카드의 color 값은 순위 원의 테두리 색으로만 쓴다. 화면 크롬에는 쓰지 않는다.
- **경고는 호박색**: #9a4a0b 글자 / #fff1de 바탕은 혜택 종료·한도·실적 같은 주의에만.

## Typography
시스템 고딕(Apple SD Gothic Neo 우선). 표시용 글꼴을 따로 두지 않는다: 이 화면은 Operate 화면이고 숫자와 한글 가독성이 먼저다.
### Hierarchy
- 제목 26/800, 카드 이름 25/800, 혜택 금액 24/800 tabular, 본문 15/400, 역 이름(라벨) 13/700 보조색.
- 한글은 `word-break: keep-all`, 금액은 `font-variant-numeric: tabular-nums`.

## Layout
최대 폭 560px 한 열, 좌우 16px. 위에서부터: 제목+처음부터 → 자주 쓰는 조건(가로 스크롤) → 결과 또는 대기 → 경로 패널. 추천 보기와 탭바는 하단 고정 도크.

## Elevation & Depth
그림자는 둘뿐: 결과 패널 `0 10px 30px -18px rgba(16,30,48,.45)`, 카드 얼굴 `0 10px 20px -12px rgba(0,0,0,.55)`. 선택된 세그먼트는 중립 `0 2px 4px -2px rgba(0,0,0,.3)`. 색 있는 광채 금지.

## Shapes
컨트롤 12px, 카드 얼굴 14px(실물 카드 비율 1.586), 패널 22px, 태그·작은 버튼은 알약형.

## Components
### Buttons
추천 보기: 노선 파랑 꽉 찬 54px, 두 줄(행동 + 현재 조건 요약). 보조 버튼: 흰 바탕 알약형 44px, 1px 구분선 테두리.
### Chips
가맹점 칩은 알약형. 자주 쓰는 조건은 12px 모서리, 1.5px 노선 파랑 테두리, 별 아이콘(SVG). 결과로 떠 있는 조건이면 꽉 찬 파랑.
### Cards / Containers
흰 패널 하나에 한 가지 일: 결과 패널, 경로 패널. 패널 안에 패널을 넣지 않는다(가맹점 보조 목록만 회색 면).
### Inputs / Fields
46px 이상, 12px 모서리, 흰 바탕 1px 테두리, 커서는 노선 색.
### Navigation
하단 3탭, 현재 탭은 노선 색 + 굵게.
### 노선 (Signature)
경로 패널 왼쪽의 5px 세로 선과 역 점. 지난 역(값이 정해진 조건)은 노선 파랑, 아직인 역은 회색. 업종 역은 환승역(크고 검은 테두리), 비어 있을 때 옅은 파랑 고리로 "여기를 누르세요"를 알린다. 결제 방법 역은 한 줄 요약으로 접혀 있고 눌러야 펼쳐진다.
### 노선 번호 원 (Signature)
순위는 카드 색 테두리의 원 안에 숫자. 1위는 카드 얼굴 위 흰 원.

## Do's and Don'ts
### Do:
- 결과에서는 카드 얼굴과 이름을 금액보다 먼저, 더 크게.
- 기본값(공금·오프라인·국내·실물카드)은 접어서 한 줄로.
- 새 조건 입력이 생기면 경로의 역으로 추가한다.
### Don't:
- 상자 한쪽에만 색 막대를 붙이지 않는다(카드 색은 원 테두리로만).
- 색 광채 그림자, 그라데이션 글자, 이모지 아이콘을 쓰지 않는다.
- 결제 기록을 저장하지 않는다. 자주 쓰는 조건은 사용자가 직접 저장한 것만.
