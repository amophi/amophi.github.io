---
title: Solarljos
order: 8
year: 2026
category: 도구
tag: "1인 개발"
tech: "Node.js, C#"
contrib:
  - { pct: "100%", commits: "56/56" }
description: 사본이 남아 있을 만한 15곳을 뒤져 지운 파일을 되살리는 Windows 복구 도구
summary: SSD의 TRIM 때문에 예전 방식의 삭제 취소로는 지운 파일을 거의 되살릴 수 없습니다. 그래서 휴지통 · 편집기 로컬 히스토리 · git · 볼륨 섀도 복사본 · AI 코딩 에이전트 기록처럼 파일의 사본이 남아 있을 만한 15곳을 한 번에 검색하고, 사본마다 경로 · 시각 · 신뢰도를 보여 준 뒤 고른 사본을 새 폴더에 되살립니다. 설치 없이 실행하는 WPF(.NET 10) 프로그램과 Node.js 엔진으로 만들어 GitHub 릴리스로 배포하고 있습니다.
role: 1인 개발 (기획 · 설계 · 개발 · 시험 · CI)
team: 1명
period: 2026.09 ~
status: 개발 중 (v0.9.1 릴리스)
metrics:
  - { value: "15곳", label: "복구 원천" }
  - { value: "23,911개", label: "실제 검색 한 번에서 찾은 사본" }
  - { value: "645개", label: "시험 (Windows 로컬 636개 통과 · 9개 건너뜀 · 실패 0)" }
highlights:
  - 휴지통 · 로컬 히스토리 · git · 섀도 복사본 · 메모장 · 한컴오피스 · 썸네일 캐시 · SD 카드 등 15곳 검색
  - 관리자 권한 없이 장치 번호를 탐색해(약 6ms) 볼륨 섀도 복사본의 예전 바이트를 꺼냄
  - 메모장 CRC32 · JetBrains SHA-1 · HWPX CRC-32 등 형식이 제공하는 검사를 통과한 사본만 내놓음
  - 파일 쓰기는 한 모듈에서만 하고, PowerShell · SQLite · git이 파일을 쓰는 경로는 모두 막음
  - 같은 커밋이면 SHA-256까지 같은 재현 가능한 빌드, 18개 언어, 외부 의존성 0개
challenges:
  - problem: core.autocrlf=true인 Windows에서 git 저장본을 그대로 내놓아, 디스크 파일과 바이트까지 같은 사본이 1,327개 중 200개뿐이었습니다.
    solution: git cat-file --batch --filters로 체크아웃과 같은 변환을 적용하고 인덱스의 디스크 크기를 비교해 1,316개로 늘렸습니다.
  - problem: 알려진 계산법(수정 시각 버림)으로는 초 아래 자릿수가 있는 파일 56,043개 중 썸네일 캐시 항목과 맞는 것이 하나도 없었습니다.
    solution: 버림 · 반올림 · 올림을 실제 파일에 대 보고 올림으로 바꿔, 이름이 붙는 썸네일 항목을 10개에서 127개로 늘렸습니다(조사 단계 기록). 저장소 문서 기준으로는 사용자 폴더 57,842개 중 260개가 캐시 항목과 맞고, 버림으로 맞는 것은 그중 16개입니다.
  - problem: 사본 23,911개를 찾는 실제 검색 중 동기 반복문이 이벤트 루프를 최대 4.3초 붙잡아 연결이 끊겼습니다.
    solution: 25ms마다 차례를 넘기는 함수를 반복문에 넣고 연결 유지 시간을 늘려, 가장 긴 멈춤을 0.5초로 줄였습니다.
stack: [Node.js 22+, Node SEA, C#, WPF (.NET 10), node:test, GitHub Actions]
links:
  - { label: "GitHub", url: "https://github.com/amophi/Solarljos" }
  - { label: "최신 릴리스", url: "https://github.com/amophi/Solarljos/releases/latest" }
---
