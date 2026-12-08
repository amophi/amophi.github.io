---
title: GCS 열반급행
display: GCS 열반급행
ko_title: true
short: GCS 열반급행
order: 10
year: 2026
category: 웹
tile: { img: t-gcs, w: 520, h: 1125, r: 0.46, alt: "GCS 열반급행 휴대폰 첫 화면, 열차 그림" }
description: 국제불교박람회 부스를 위한 커머스 · 커뮤니티 통합 플랫폼
summary: 국제불교박람회에 참가하는 열반급행 부스를 위한 플랫폼으로, 굿즈 판매 · 판매팀 상품 등록 · 관리자 주문 정산 · 게시판을 Next.js와 PostgreSQL로 만들었습니다. 누적 결제 2,887건(현장 1,804건, 온라인 1,083건), 총 거래액 18,431,000원을 처리했고 일 최대 요청 5.9만 회에서 서버 다운타임 없이 운영했습니다. 다음 행사를 준비하는 3차 개발에서는 현장 직원 권한과 환불 정합성을 설계해 2026년 11월 운영에 반영했습니다.
role: 백엔드 · 프론트엔드 개발
team: 32명 (개발팀 3명)
period: 2025.08 ~ 2026.04
status: 운영 중
metrics:
  - { value: "2,887건", label: "누적 결제 (현장 1,804 · 온라인 1,083)" }
  - { value: "1,843만 원", label: "총 거래액 (18,431,000원)" }
  - { value: "0시간", label: "서버 다운타임 (일 최대 요청 5.9만 회)" }
highlights:
  - 상품을 운영본과 요청본 테이블로 나눠 관리자가 승인한 데이터만 노출, 상품마다 요청본 1개만 두는 덮어쓰기 정책
  - 즉시 결제와 빌링키 펀딩 결제를 서로 다른 결제대행사로 나눠 연동
  - Zod 스키마를 폼과 API가 함께 써서 잘못된 요청을 DB 접근 전에 400으로 차단
  - 서버 상태는 TanStack Query, 화면 상태는 Zustand로 나눠 관리
  - 3차 개발에서 직원 초대 코드 · 승인 권한, 주문 행 잠금 환불, 요청 키로 현장 포스 중복 결제 방지
challenges:
  - problem: 브라우저에서 결제 금액을 바꿔 보내면 상품 가격과 결제 금액이 어긋날 위험이 있었습니다.
    solution: 결제 전 서버에 임시 주문을 만들고, 받은 결제 번호로 결제 서버를 직접 조회해 금액이 같을 때만 주문 확정과 재고 차감을 했습니다.
  - problem: 서버리스 함수가 요청마다 DB 커넥션을 새로 맺어, 접속이 몰리면 커넥션 풀이 고갈될 위험이 컸습니다.
    solution: Prisma Client를 전역에 캐싱하는 싱글톤으로 감싸 이미 만든 커넥션을 다시 쓰게 했습니다.
  - problem: 결제대행사 응답을 받지 못하면 돈은 환불됐는데 주문은 결제완료로 남을 수 있다는 리뷰 지적을 받았습니다.
    solution: 환불 의도를 먼저 저장하고 취소가 실패하면 실제 결제 상태를 다시 조회하며, 확정하지 못한 주문은 '환불 처리 중'으로 두어 중복 요청을 막았습니다.
stack: [Next.js 14, TypeScript, PostgreSQL, Prisma, TanStack Query, Zustand, Zod, PortOne, Vercel, Railway]
links:
  - { label: "웹사이트", url: "https://www.gcsweb.kr" }
strip:
  - { src: gcs-phone, alt: "GCS 열반급행 휴대폰 첫 화면, 불교박람회 안내", w: 900, h: 1948 }
  - { src: gcs-archive-phone, alt: "GCS 아카이브 화면, 2026 불교박람회 부스 사진", w: 900, h: 1948 }
---
