---
title: CampusScanner
display: CampusScanner
short: CampusScanner
order: 6
year: 2026
category: 웹
tile: { img: t-campusscanner, w: 1000, h: 562, r: 1.78, alt: "CampusScanner 첫 화면, 파리의 단기 프로그램 소개" }
description: 해외 대학의 단기 프로그램을 한곳에서 찾고 비교하는 서비스
summary: 교환학생은 부담스럽고 여행만 가기는 아쉬운 대학생을 위해, 해외 대학의 Summer · Winter School 같은 1~6주 단기 프로그램의 일정 · 비용 · 지원 마감을 학교 공식 출처와 함께 보여 주는 서비스입니다. MEVI 팀에서 공동으로 개발하고 있고, 저장소에서 가장 많은 커밋을 맡았습니다. 2026년 11월에 공개 베타를 열었습니다.
role: 공동 개발
team: MEVI
period: 2026.10 ~
status: 공개 베타 운영 중
metrics:
  - { value: "254건", label: "작성한 커밋" }
  - { value: "1~6주", label: "다루는 프로그램 길이" }
  - { value: "2~3개", label: "한 번에 비교하는 프로그램 수" }
highlights:
  - 국가 · 시즌 · 연도 필터 조건을 주소에 남겨, 새로고침하거나 공유해도 같은 결과가 나오게 함
  - 일정 · 지원 마감 · 참가비 · 마지막 확인일 · 학교 공식 페이지를 보여 주고, 확인되지 않은 값은 추정하지 않고 '미확인'으로 표시
  - 프로그램 2~3개의 일정 · 비용 · 지원 조건 비교와 브라우저 저장 목록
  - 수집한 사람과 검수한 사람이 같으면 DB 제약이 거부하고, draft → reviewed → published 순서로만 공개 (RLS)
  - 없는 세션과 비공개 세션은 같은 404로, DB 조회 장애는 5xx로 구분
challenges:
  - problem: 모음 사이트의 정보는 연도가 지났거나 확정 전 금액이 섞여 있어 그대로 쓰면 틀린 안내가 됩니다.
    solution: 대학 · 프로그램 공식 페이지와 PDF만 최종 근거로 삼고, 값마다 출처 주소 · 근거 문장 · 확인일을 남기게 했습니다.
stack: [Next.js, TypeScript, Supabase, PostgreSQL, Python]
cover: campusscanner-desk
cover_w: 1280
cover_h: 720
cover_alt: "CampusScanner 첫 화면"
links:
  - { label: "CampusScanner", url: "https://campusscanner.com" }
  - { label: "MEVI 팀 사이트", url: "https://mevi-team.github.io/" }
strip:
  - { src: campusscanner-explore, alt: "CampusScanner 지역 탐색 화면, 유럽 지도 위의 프로그램", w: 600, h: 1298 }
  - { src: campusscanner-list, alt: "CampusScanner 프로그램 목록, 일정 · 참가비 · 지원 마감이 적힌 프로그램 카드", w: 600, h: 1298 }
  - { src: campusscanner-detail, alt: "CampusScanner 프로그램 상세 화면, 신청 방법 보기와 비교에 담기 버튼", w: 600, h: 1298 }
---
