---
title: D(ead)0
order: 13
year: 2025
category: 게임
tag: "팀장 · 기획 · 개발"
tech: "Unity, C#"
contrib:
  - { pct: "55.7%", commits: "34/61" }
description: 일상 속 물건을 무기로 싸우는 탑다운 2D 액션 서바이벌
summary: 일상 속 다양한 물건을 무기로 바꿔 가며 적과 맞서는 탑다운 2D 액션 서바이벌입니다. 근접 · 원거리 투척 · 지속 장판처럼 특성이 다른 무기를 상황에 맞게 바꾸고, 이동과 대시로 살아남습니다. 개발 팀장으로 기획 · 클라이언트 개발 · 디자인 · 사운드를 맡아 무기 전환 구조, 물리 기반 이동, 펄린 노이즈 무한 맵과 동적 길찾기를 만들었습니다.
role: 개발 팀장 · 기획 · 클라이언트 개발 · 디자인 · 사운드
team: 4명
period: 2025.10 ~ 2025.12
status: 배포 중
metrics:
  - { value: "7종", label: "무기 (맨손 포함, 빼면 6종)" }
  - { value: "16×16", label: "무한 맵 청크 크기" }
highlights:
  - 무기별 클래스를 나누고 상태 기반으로 전환, 쓰지 않는 무기는 스크립트와 외형을 모두 끔
  - 팀원이 만든 플라스크(던진 뒤 0.5초에 폭발)가 쓰는 지속 피해 장판, 장판은 1초 뒤 사라지고 안의 적은 각자 정해진 간격으로 피해
  - Mathf.PerlinNoise 무한 맵을 16×16 청크로 나눠 플레이어 주변 7×7 = 49청크만 유지하고 나머지는 해제 (얼마나 멀리 가도 유지 청크 수 일정)
  - 청크를 만들거나 지울 때 그 영역의 적 길찾기 그래프만 다시 계산
challenges:
  - problem: transform.Translate로 이동하자 캐릭터가 얇은 벽을 뚫고 지나가거나 화면 밖으로 나갔습니다.
    solution: 입력은 Update, 이동은 FixedUpdate의 rb.MovePosition으로 나누고, 다음 위치를 화면 좌표 안으로 묶었습니다.
  - problem: 런타임에 생기고 지워지는 지형을 길찾기 데이터가 알지 못해 적이 벽에 끼었습니다.
    solution: 청크 경계를 계산해 그 영역의 A* 그래프만 다시 계산하게 했습니다.
stack: [Unity, C#, A* Pathfinding]
cover: dead0
cover_w: 1400
cover_h: 933
cover_alt: "D(ead)0 표지"
links:
  - { label: "GitHub", url: "https://github.com/amophi/Netson" }
---
