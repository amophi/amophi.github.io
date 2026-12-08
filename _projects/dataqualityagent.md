---
title: DataQualityAgent
display: Data Quality Agent
short: DataQualityAgent
order: 3
year: 2026
category: 현장실습
tile: { big: "96/96", line: "기존 측정 시나리오와 결과 일치", tone: pink, r: 1.3, len: 1.77 }
description: ISO/IEC 25024 · 5259-2 기반 데이터 품질 측정 데스크톱 앱에 자동 측정, STELLA 연동, 품질 지표를 더한 작업
summary: 데이터 품질을 국제 표준 지표로 재는 데스크톱 앱 DataQualityAgent에 주기 자동 측정과 STELLA 연동을 만들고, 품질 지표 8종을 구현했습니다. 표준이 정하지 않은 셈법은 숫자로 차이를 보여 주고 결정 표로 협의했고, 기존 측정 시나리오와 다른 DB에서 결과가 한 줄도 다르지 않은지 대조해 확인했습니다.
role: 자동 측정 설계·개발, STELLA 연동, 품질 지표 개발
team: 슈어소프트테크 AX품질팀
period: 2026.11 (3주)
status: 제품 반영
metrics:
  - { value: "8종", label: "ISO/IEC 품질 지표 구현 (5259 7종 · 25024 1종)" }
  - { value: "57회", label: "PostgreSQL 16에서 다시 돌린 측정, MariaDB 결과와 줄 단위로 일치" }
  - { value: "433개", label: "자동 시험 추가" }
highlights:
  - 저장한 측정 설정을 주기마다 스스로 실행하고, 창을 닫아도 알림 영역에서 측정이 이어지게 함
  - 같은 앱이 두 번 켜지지 않게 막아 측정이 겹치지 않도록 함
  - 에이전트가 바꾼 결과 형식(파일·DB 측정, 지표별 추가 정보, 레코드 그룹별 세부 결과)을 STELLA가 받아 저장하고 대시보드에 표시
  - 5259 지표 7종과 25024 지표 1종을 DB · 엑셀 · CSV 측정까지 구현
  - 15개 지표의 DB 측정을 PostgreSQL 16에서 57회 돌려 MariaDB 결과와 줄 단위로 모두 일치
challenges:
  - problem: 표준이 정하지 않은 셈법이 있어 구현마다 결과가 달라질 수 있었습니다.
    solution: 방법별로 숫자가 어떻게 달라지는지 보여 주는 결정 표를 만들어 협의한 뒤 구현했습니다.
  - problem: 다른 DB에서도 같은 값이 나오는지는 문서에 '미확인'으로 남아 있었습니다.
    solution: 컨테이너에 PostgreSQL 16 시험 DB를 띄우고 측정 시나리오 57회를 원본 DB만 바꿔 돌려 모든 값이 같음을 보였습니다.
stack: [Python, PySide6, SQLite, pytest, PyInstaller, Java, Spring]
---
