---
title: SwapStay
order: 5
year: 2026
category: 웹
tag: "MEVI · 공동 개발"
tech: "Next.js, TypeScript, Supabase, PortOne"
contrib:
  - { pct: "100%", commits: "390" }
private: true
description: 같은 기간에 서로의 집을 바꿔 머무는 국내 집 교환 서비스
summary: 같은 기간에 서로의 집을 바꿔 지내는 회원을 이어 주는 서비스로, MEVI에서 공동으로 개발하고 있습니다. 회원끼리는 돈이 오가지 않고, 교환이 확정되면 두 회원이 같은 정액 서비스료를 냅니다. 숙박업으로 보이지 않도록 법적 판단을 먼저 세우고 그 판단을 화면과 데이터베이스 규칙으로 옮겼고, 실제 Supabase와 결제 테스트 채널로 결제 · 부분 환불 · 본인확인 리허설을 마쳤습니다. 사업자등록 뒤 출시할 예정입니다.
role: 공동 개발
team: MEVI
period: 2026.10 ~
status: 출시 준비 중 (실서버 리허설 완료)
metrics:
  - { value: "1,141개", label: "자동 시험 통과 (2026.12.09, 전체 1,142 · 건너뜀 1 · 실패 0)" }
  - { value: "30개 항목", label: "실서버 자동 점검 통과" }
  - { value: "11분 → 1분 안", label: "전체 시험 시간 (시험 DB 복제, 기존 기록 · 2026.12.09 실행은 156초)" }
highlights:
  - 동시 맞교환 · 정액 서비스료 · 집 1채 · 연 90박 상한 같은 법률 검토 조건을 TypeScript와 SQL 양쪽에서 강제
  - 테이블 권한을 회수하고 검증된 DB 함수만 연 함수 전용 API, 운영자 처리는 수정 · 삭제를 막은 감사 기록
  - 결제를 서버가 다시 조회해 금액 · 채널 · 통화 · 결제수단을 확인하고, 100% · 50% · 20% 단계별 부분 환불
  - 본인확인 연계정보는 비밀키 해시, 휴대폰 번호는 AES-GCM 암호화, 기한이 지난 정보는 예약 작업이 지움
  - 법률 판단 결정 60개 항목을 결정 문서에 남기고 결정마다 반영 커밋을 기록 (2026.11.27, 11.17 시점 55건)
  - PGlite로 실제 Postgres SQL을 검증하고, 한국 시간 0시 경계 시험 505개 통과(기존 기록, 2026.12.09 테스터 시험 487개) · 미래 날짜 11곳에서 전체 1,030개 통과
challenges:
  - problem: 가짜 결제 · PGlite 시험은 모두 통과했지만, 실제 Supabase와 결제 서버에 연결하자 로그인 코드 자릿수, 로그인 기록, CSP 차단 문제가 드러났습니다.
    solution: 로그인 코드를 6자리 · 10분으로 올리고 로그인 기록을 서비스가 직접 남기며, CSP에 결제 준비 도메인을 허용해 실서버 자동 점검 30개 항목을 통과했습니다.
  - problem: 이메일 로그인과 함께 비밀번호 가입이 열려 있어, 공개 키만으로 남의 이메일에 비밀번호를 걸어 미리 가입해 둘 수 있었습니다.
    solution: 계정에 비밀번호가 저장되는 순간 데이터베이스 트리거가 비우게 해 어떤 경로로도 비밀번호 로그인이 되지 않게 했습니다.
  - problem: 화면에서 숨긴 대표의 주소와 휴대폰 번호가 브라우저로 내려가는 JS 묶음에 남아 있었습니다.
    solution: 빌드 결과 전체에서 주소 · 전화번호를 찾는 배포 전 검사를 만들고, 브라우저용 코드에서 값을 뺐습니다.
stack: [Next.js 16, React 19, TypeScript, Supabase, PortOne V2, Vitest, PGlite, Playwright, Cloudflare Pages]
cover: swapstay-desk
cover_w: 1800
cover_h: 1125
cover_alt: "SwapStay 첫 화면"
links:
  - { label: "소개 사이트", url: "https://swapstay.pages.dev" }
gallery:
  - { src: swapstay-explore, alt: "SwapStay 둘러보기, 지역 그림이 붙은 예시 집 목록", w: 1800, h: 1125 }
  - { src: swapstay-fee, alt: "SwapStay 서비스료 안내와 교환 예시", w: 1800, h: 1125 }
strip:
  - { src: swapstay-phone, alt: "SwapStay 휴대폰 첫 화면", w: 900, h: 1948 }
  - { src: swapstay-explore-phone, alt: "SwapStay 휴대폰 둘러보기 화면", w: 900, h: 1948 }
---
