---
title: 어서오세요 필동 편의점에!
order: 11
year: 2025
category: 게임
tag: "팀장 · 기획 · 개발"
tech: "Unity, C#"
contrib:
  - { pct: "31.3%", commits: "66/211" }
private: true
description: 편의점 아르바이트의 업무와 돌발 상황을 담은 미니게임 모음
summary: 아르바이트생의 일상 업무와 돌발 상황을 미니게임으로 풀었습니다. 손님의 신분증 확인, 컨베이어 벨트 물품 분류, 화재 진압처럼 조작 방식과 속도가 다른 미니게임을 이어서 해 내며 최고 점수를 노립니다. 팀장으로 기획 · Unity C# 개발 · UI와 스프라이트 · 사운드 · 컷씬 연출을 맡았고 itch.io에 배포했습니다.
role: 팀장 · 기획 · 개발 · 디자인 · 사운드 · 컷씬
team: 3명
period: 2025.09 ~ 2026.06
status: 배포 중
metrics:
  - { value: "3종", label: "미니게임 (신분증 검사 · 물품 분류 · 화재 진압)" }
  - { value: "1~3", label: "물품 분류 스테이지 레벨" }
highlights:
  - 미니게임 3종의 코어 루프와 레벨 스케일링을 설계하고, 단순 업무 사이에 화재 진압 돌발 이벤트 배치
  - 옵저버 패턴으로 한국어 · 영어 실시간 전환
  - 레벨이 오를수록 물품 종류와 단축키(A · S · D · J · K · L) 입력이 늘어나는 난이도
  - 진행도 바 · 단축키 안내 · 인내심 게이지 등 UI와 오브젝트 스프라이트 직접 제작
  - 카메라 흔들림과 파티클을 결합한 타이밍 기반 컷씬 연출
challenges:
  - problem: 언어를 바꿀 때 씬의 모든 텍스트 UI를 찾아 바꾸는 방식이 느리고 관리도 어려웠습니다.
    solution: 언어 변경 이벤트를 두고 각 스크립트가 구독하게 해, 언어가 바뀌면 UI 텍스트와 대사가 바로 갱신되게 했습니다.
  - problem: 물품과 레벨별 키 조건이 늘면서 판정 · 사운드 · 실패 카운트 코드가 입력마다 중복됐습니다.
    solution: 판정과 피드백을 함수 하나로 묶고 결과를 콜백으로 넘겨, 새 물품과 단축키를 한 줄로 추가하게 했습니다.
stack: [Unity, C#]
cover: pildong-1
cover_w: 1260
cover_h: 720
cover_alt: "게임 첫 화면, 필동편의점 앞 골목과 메뉴"
links:
  - { label: "itch.io에서 하기", url: "https://yj720.itch.io/the-ultimate-hardcore-convenience-store" }
gallery:
  - { src: pildong-2, alt: "편의점 매장 화면, 별점과 손님", w: 1280, h: 720 }
  - { src: pildong-3, alt: "물품 분류 미니게임, 컨베이어 양쪽의 단축키", w: 1280, h: 720 }
  - { src: pildong-4, alt: "화재 진압 미니게임, 불이 난 전자레인지와 소화기", w: 1280, h: 720 }
  - { src: pildong-5, alt: "담배 진열장이 나오는 미니게임 화면", w: 1280, h: 720 }
---
