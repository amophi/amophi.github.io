---
title: Android Panel
display: Android Panel
short: Android Panel
order: 7
year: 2026
category: 도구
tile: { big: "70", to: "2", unit: "ms", line: "터치 입력 지연", tone: navy, r: 0.98, len: 2.37 }
description: USB로 연결한 안드로이드 화면을 VS Code 사이드바에서 보고 조작하는 확장
summary: 연결한 안드로이드 기기의 화면을 VS Code 사이드바 패널에 띄우고 마우스와 키보드로 조작합니다. scrcpy 실행 파일 대신 기기의 scrcpy 서버와 직접 통신하는 클라이언트를 npm 의존성 없이 순수 JavaScript로 만들어, 앱 하나를 가상 디스플레이에 따로 띄우고 폰 본체 화면은 비워 둘 수 있습니다. VS Code Marketplace와 Open VSX에 v0.3.1을 배포했습니다.
role: 1인 개발 (기획 · 설계 · 구현 · 실기기 검증 · 배포 자동화)
team: 1명
period: 2026.09 ~
status: 배포 중 (v0.3.1)
metrics:
  - { value: "1,199회", label: "Open VSX 다운로드 (2026.12.03 기준)" }
  - { value: "0.1초", label: "디코더 오류 뒤 화면이 돌아오는 시간 (약)" }
  - { value: "0개", label: "npm 의존성" }
highlights:
  - adb reverse 터널로 scrcpy 서버의 영상 · 제어 소켓을 받고, H.264를 웹뷰의 WebCodecs로 디코딩
  - 앱 하나를 기기와 같은 크기 · 밀도의 가상 디스플레이에 띄우는 표시 방식과 앱 선택기
  - 입력을 scrcpy 제어 소켓의 바이트 직렬화로 옮겨 입력 지연 약 70ms → 약 2ms
  - 최신 프레임만 그리고, 디코더 오류 때 키프레임을 다시 요청해 약 0.1초 안에 복구
  - 편집기 IME를 거쳐 한글을 조합하고, ASCII 밖 글자는 기기 클립보드로 붙여 넣음
  - 태그 푸시 → 시험 → .vsix 빌드 → Open VSX 배포 → GitHub Release 첨부 자동화
challenges:
  - problem: 앱이 가로 화면을 요청하면 scrcpy가 보내는 12바이트 세션 패킷의 높이를 페이로드 길이로 읽어 스트림이 깨지고 앱이 종료됐습니다.
    solution: scrcpy v4.1 소스로 형식을 확인하고 실기기 회전 스트림을 캡처해 파서를 고쳐, 옛 파서가 126개 중 40개만 읽던 패킷을 모두 읽게 했습니다.
  - problem: adb shell input tap은 터치 주입까지 중앙값 69.6ms가 걸렸고, 휠 한 칸에 화면의 약 75%가 내려갔습니다.
    solution: 포인터 · 휠 입력을 scrcpy 제어 소켓으로 보내 중앙값을 약 2ms로 줄였습니다.
  - problem: 기기가 잠들면 주입한 탭이 깨우기 동작으로 처리돼, 화면은 나오는데 클릭이 먹지 않았습니다.
    solution: 시작할 때와 8초 간격 상태 확인에서 기기를 깨우고, 폰 잠금까지 막는 '화면 켜 두기' 옵션은 쓰지 않았습니다.
stack: [JavaScript, VS Code Extension API, scrcpy 서버 프로토콜, WebCodecs (H.264), adb, GitHub Actions]
links:
  - { label: "GitHub", url: "https://github.com/amophi/android-panel" }
  - { label: "VS Code Marketplace", url: "https://marketplace.visualstudio.com/items?itemName=amophi.android-panel" }
  - { label: "Open VSX", url: "https://open-vsx.org/extension/amophi/android-panel" }
---
