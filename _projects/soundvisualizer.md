---
title: SoundVisualizer
order: 4
year: 2026
category: 앱
tag: "SOVIS · 팀장"
tech: "Kotlin, C++, C#, ONNX Runtime"
contrib:
  - { name: "Android", pct: "81.7%", commits: "228/279" }
  - { name: "Windows", pct: "69.9%", commits: "216/309" }
description: 소리의 방향 · 크기 · 종류를 화면 가장자리에 그려 주는 접근성 앱 (Android · Windows)
summary: 청각장애인과 난청 사용자를 위해, 재생되는 소리가 어느 쪽에서 얼마나 크게 어떤 종류로 나는지를 화면 위 오버레이로 보여 줍니다. Windows판은 영상 · 음악 · 게임 · 화상회의 어떤 화면 위에서도 클릭을 막지 않고 동작하고, Android판은 다른 앱 위에 소리의 방향과 크기를 겹쳐 그리면서 온디바이스 AI가 분류한 소리 종류를 색과 진동으로 알립니다. 팀 SOVIS의 팀장으로 기획부터 개발 · 배포까지 이끌었고, 농학교 청각장애 학생들의 실증을 거쳐 2026년에 공모전 세 곳에서 상을 받았습니다.
role: 팀장 · 기획 · 앱 개발 · AI 연동 · CI/CD
team: SOVIS (Android 5명 · Windows 4명)
period: 2026.03 ~
status: 배포 중 (누적 다운로드 Android 384회 · Windows 229회)
metrics:
  - { value: "3개", label: "2026년 공모전 수상 (해커톤 입선 · 장려상 · 은상)" }
  - { value: "613회", label: "누적 다운로드 (Android 384 · Windows 229, 2026.12.09 기준)" }
  - { value: "1,618개", label: "Windows 자동 시험 (v2.3.4, v2.1 때 1,311개)" }
highlights:
  - "Windows: Win32 확장 스타일로 클릭이 통과되는 투명 오버레이, 파도 · 원형 · 패드 · 외곽선 모드와 인게임 에디터"
  - "Windows: 시각화 모듈이 도형만 돌려주는 플러그인 구조, 오디오 연산 힙 할당 0 Bytes"
  - "Windows v2.0: Android판의 AI 파이프라인(YAMNet 전처리 교정), 소리 521개 분류 탭, 18개 언어 이식"
  - "Android: 스테레오 2채널을 Mid/Side로 나눠 화면 둘레 8방향에 업믹스하고 주사율과 무관하게 스무딩"
  - "Android: Direct ByteBuffer로 복사 없이 네이티브에 넘기고, 렌더 프레임당 할당 0"
  - "Android: 조용할 때 33ms 확인 루프 대신 캡처 스레드가 깨우게 바꿔 초당 깨어남 328~343 → 82~83"
  - "Android: 가장자리 띠만 그리게 바꿔 한 코어 기준 외곽선 모드 89% → 46%, 패드 68% → 26%"
  - "Android PR 221개 작성 · 병합된 253개 중 251개 병합(기존 기록 232개) · 팀원 PR 리뷰 41건, 태그 푸시 릴리스 자동화와 유닛 시험 892개(계측 109개 별도) · APK 서명 검증 CI"
  - "청각장애 학생 실증에서 나온 '설정이 어렵다'는 의견을 그림으로 선택하는 쉬운 설정으로 반영"
challenges:
  - problem: "Windows판에서 매 프레임 byte[] 변환과 LINQ .Max()가 힙에 임시 객체를 쌓아, 가비지 컬렉터가 돌 때 오버레이가 멈칫했습니다."
    solution: "MemoryMarshal.Cast · ReadOnlySpan과 스택 연산으로 바꿔 오디오 연산의 힙 할당을 0 Bytes로 만들었습니다."
  - problem: "Android판의 진동 판단이 0.1초마다 가장 최근 버퍼(11.6ms) 하나만 봐서, 30~60ms짜리 총소리에 화면은 빨개져도 진동이 오지 않았습니다."
    solution: "진동용 누적 피크를 따로 두어 0.1초 구간 전체의 최댓값을 보게 하고, 판단 로직과 네이티브 계약을 시험으로 고정했습니다."
  - problem: "게임 중 헤드셋이 꺼지거나 출력 장치를 바꾸면 WASAPI 캡처가 끝나 오버레이가 멈췄습니다."
    solution: "팀원의 첫 구현(300ms)을 이어받아, IMMNotificationClient로 기본 장치 변경을 감지하면 500ms 뒤 캡처 엔진을 다시 시작하고 새 장치의 채널 구성으로 이어 그리게 했습니다."
stack: [Kotlin, Jetpack Compose, C++ (JNI), C#, WPF (.NET), WASAPI, ONNX Runtime, YAMNet, Silero VAD, GitHub Actions]
cover: sv-android-page
cover_w: 1800
cover_h: 1038
cover_alt: "팀 SOVIS 사이트의 SoundVisualizer Android 화면"
cover_caption: "팀 SOVIS 사이트의 제품 화면. 휴대폰 테두리의 색과 모양이 소리의 종류와 방향에 따라 바뀝니다."
links:
  - { label: "Android 저장소", url: "https://github.com/SOVIS-Team/SoundVisualizer-Android" }
  - { label: "Windows 저장소", url: "https://github.com/SOVIS-Team/SoundVisualizer-Windows" }
  - { label: "팀 SOVIS 사이트", url: "https://sovis-team.github.io/" }
gallery:
  - { src: sv-demo-1, alt: "체험 데모, 오른쪽에서 난 곰 울음소리가 화면 오른쪽 가장자리에 빨갛게 그려진 장면", w: 1368, h: 770 }
  - { src: sv-demo-2, alt: "체험 데모, 사람 말소리가 양쪽 가장자리에 노랗게 그려지고 자막이 나오는 장면", w: 1368, h: 770 }
  - { src: sv-windows-page, alt: "팀 SOVIS 사이트의 SoundVisualizer Windows 화면", w: 1800, h: 1038, span: true }
gallery_caption: "윗줄 두 장은 팀 사이트의 체험 데모로, 앱과 같은 그리기 방식으로 소리의 방향 · 크기 · 종류를 화면 가장자리에 그립니다. 아래는 팀 사이트의 Windows판 제품 화면입니다."
figures:
  - { src: sv-android, w: 2000, h: 574, alt: "SoundVisualizer Android 화면 다섯 가지: 환경음, 사람 소리, 위협음, 왼쪽, 오른쪽" }
  - { src: sv-windows, w: 2400, h: 342, alt: "SoundVisualizer Windows 오버레이 다섯 가지" }
---
