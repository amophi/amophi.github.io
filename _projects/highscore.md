---
title: 하이스쿨 하이스코어
display: 하이스쿨 하이스코어
ko_title: true
short: 하이스쿨 하이스코어
order: 13
year: 2026
category: 게임
tile: { img: highscore, w: 1000, h: 475, r: 2.1, alt: "‘하이스쿨 하이스코어’ 로고" }
description: 고등학교 생활을 소재로 한 초스피드 미니게임 모음
summary: 고등학교 생활을 소재로 한 초스피드 미니게임 모음입니다. 5~10초 안에 상황을 파악하고, 스테이지마다 다른 조작(터치, 타이밍 조준, 기억력)을 해내 최고 점수를 노립니다. 6명이 함께 만들었고, 동물 수 세기 · 높이 맞추기 · 야바위 음식 찾기 · 리듬 판정 스테이지의 로직과 입력 처리를 맡았습니다.
role: 클라이언트 · 미니게임 개발
team: 6명
period: 2025.05 ~ 2026.07
status: 진행 중
metrics:
  - { value: "5~10초", label: "미니게임 하나의 제한 시간 (약)" }
  - { value: "4단계", label: "난이도 레벨" }
highlights:
  - 미니게임마다 '시작 · 진행 · 판정 · 종료' 흐름을 인터페이스 하나로 통일
  - 레벨에 따라 오브젝트 수 · 이동 속도 · 섞는 횟수를 바꾸는 난이도 조절
  - 모바일 터치와 PC 마우스를 함께 받고 지정한 UI 영역 안만 판정
  - 외부 에셋 없이 Ease In/Out 수식과 보간으로 접시 섞기 연출
challenges:
  - problem: 충돌로 판정하던 리듬 노트가 모바일에서 프레임이 떨어지면 판정선을 뚫고 지나가 판정이 빠졌습니다.
    solution: 노트의 목표 시간과 현재 진행 시간의 차가 허용 오차 안일 때 터치를 인정하는 시간 기반 판정으로 바꿨습니다.
  - problem: 접시를 일정한 속도로 옮겨 갑자기 출발하고 뚝 멈추는 기계적인 움직임이 나왔습니다.
    solution: 시간 비율에 Ease In/Out 식을 적용해 가속 · 감속하게 했습니다.
stack: [Unity, C#]
cover: highscore
cover_fit: contain
cover_w: 1000
cover_h: 475
cover_alt: "‘하이스쿨 하이스코어’ 로고"
links:
  - { label: "GitHub", url: "https://github.com/DguFarmSystem/4th-game-High-School-High-Score" }
---
