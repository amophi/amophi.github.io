# amophi.github.io

김도환의 포트폴리오 사이트입니다. Jekyll로 만들었고, GitHub Pages가 `main` 브랜치를 그대로 빌드합니다.

- 사이트: <https://amophi.github.io>
- GitHub 프로필: <https://github.com/amophi>

## 구성

| 위치 | 내용 |
|---|---|
| `index.html` | 첫 화면: 이름, 작업 모음, 지금 만드는 서비스, 측정 전후, 소개, 연락 |
| `_projects/*.md` | 작업 한 개가 파일 한 개입니다. 머리말만 채우면 `/work/<파일 이름>/` 페이지가 생깁니다 |
| `_data/wall.yml` | 첫 화면 작업 모음의 줄, 순서, 줄 높이 |
| `_data/figures.yml` | 측정 전후 값. 첫 화면 목록, 작업 페이지, '이 시간만큼 기다려 보기'가 함께 씁니다 |
| `_data/records.yml` | 수상, 자격 · 어학, 기술 |
| `_layouts/`, `_includes/` | 페이지 틀과 공통 조각 (머리, 위 메뉴, 바닥) |
| `assets/css/site.css`, `assets/js/site.js` | 스타일과 동작 |
| `assets/img/` | 사이트가 쓰는 그림 (WebP) |
| `tools/prep_images.py` | 원본 그림을 WebP로 줄이는 스크립트 |

## 로컬에서 보기

Ruby를 설치하지 않고 Docker로 봅니다. 저장소 폴더에서 실행합니다.

```bash
docker run --rm -p 4000:4000 \
  -v "$PWD:/srv/site" -v amophi-jekyll-gems:/usr/local/bundle -w /srv/site ruby:3.3 \
  bash -c "bundle install --quiet && bundle exec jekyll serve --host 0.0.0.0 --force_polling"
```

<http://localhost:4000> 에서 열립니다. 파일을 고치면 몇 초 뒤 다시 빌드됩니다.

Windows의 Git Bash에서는 경로가 바뀌지 않게 앞에 `MSYS_NO_PATHCONV=1`을 붙이고, `$PWD` 자리에 `C:/.../amophi.github.io`처럼 Windows 경로를 씁니다.

## 작업 추가하기

1. `_projects/<주소에 쓸 이름>.md`를 만들고 머리말을 채웁니다. 가까운 작업의 파일을 복사해 고치면 빠릅니다.
2. `_data/wall.yml`의 원하는 줄에 그 이름을 넣습니다. 넣지 않으면 첫 화면 작업 모음에는 나오지 않고 주소로만 열립니다.
3. 고치기 전과 뒤를 잰 값이 있으면 `_data/figures.yml`에 줄을 더합니다.

### 머리말 항목

| 항목 | 뜻 |
|---|---|
| `title`, `display`, `short` | 제목, 페이지 맨 위에 크게 쓰는 이름, 타일 아래와 바닥 메뉴에 쓰는 짧은 이름 |
| `ko_title: true` | 한글 제목일 때 넣습니다 (본문 글꼴로 씁니다) |
| `order`, `year`, `category` | '다음 작업' 순서, 연도, 종류 |
| `description`, `summary` | 한 줄 소개 (검색과 링크 미리보기에도 쓰입니다), 개요 문단 |
| `role`, `team`, `period`, `status` | 역할, 인원, 기간, 상태 |
| `metrics` | 큰 숫자 두세 개: `{ value: "433개", label: "자동 시험 추가" }` |
| `highlights` | 주요 구현 목록 |
| `challenges` | 문제와 해결: `{ problem: "...", solution: "..." }` |
| `stack`, `links` | 기술 목록, 링크: `{ label: "저장소", url: "https://..." }` |
| `cover`, `cover_w`, `cover_h`, `cover_alt`, `cover_caption` | 맨 위 큰 그림 (`assets/img/`의 파일 이름, 확장자 없이) |
| `gallery` | 두 칸 그림 묶음: `{ src, alt, w, h, span: true }` (`span`은 한 줄 전체) |
| `strip` | 휴대폰 화면처럼 세로로 긴 그림 묶음: `{ src, alt, w, h }` |
| `figures` | 흰 바탕 그림 (제품 소개 그림 등) |
| `tile` | 첫 화면 타일. 아래 참고 |

### 타일

그림이 있는 작업은 그림 타일을 씁니다.

```yaml
tile: { img: t-swapstay, r: 1.6, alt: "SwapStay 첫 화면" }
```

그림이 없는 작업은 그 작업을 대표하는 숫자를 씁니다. 같은 숫자가 작업 페이지 맨 위에도 화면 폭으로 크게 나옵니다.

```yaml
tile: { big: "3.9", to: "0.2", unit: "초", line: "동시 접속 50명 평균 응답", tone: pink, r: 1.3, len: 2.88 }
```

- `r`: 같은 줄 안에서 이 타일이 차지하는 폭의 비율입니다.
- `tone`: `pink`(분홍 바탕) 또는 `navy`(남색 바탕).
- `len`: 숫자 줄의 폭을 글자 크기 단위(em)로 적은 값입니다. 이 값으로 글자를 타일 폭에 맞춥니다. 숫자 한 자 0.36, 마침표와 쉼표 0.15, 화살표 0.76, 단위 0.45로 더하면 맞습니다. 넘치지 않게 조금 크게 적습니다.
- 값이 여러 개면 `lines: ["+50 +45", "+35 +20"]`처럼 두 줄로 적고, `len`(한 줄의 폭)과 `len_row`(한 줄로 이었을 때의 폭)를 함께 적습니다.

### 측정 전후

```yaml
- { work: HERB, slug: herb, metric: "관리자 대시보드 응답", before: "13.9", after: "0.18", unit: "초", year: 2026, pick: "HERB 관리자 대시보드" }
```

- `slug`는 `_projects`의 파일 이름입니다. 그 작업 페이지에도 같은 줄이 나옵니다.
- `pick`을 적은 줄은 첫 화면의 '이 시간만큼 기다려 보기'에서 선택할 수 있습니다. 시간(초, ms)인 줄에만 적습니다. 맨 위에 있는 `pick` 줄이 처음에 보입니다.
- 천 단위 쉼표처럼 숫자와 다르게 적어야 하면 `before_label`, `after_label`을 씁니다.

## 그림

`assets/img/`에는 줄인 WebP만 둡니다. 원본은 `tools/sources/`에 두고 커밋하지 않습니다.

```bash
python tools/prep_images.py      # Pillow가 필요합니다
```

새 그림은 스크립트의 `JOBS` 표에 `이름: (원본 파일, 최대 폭, 자를 영역)`으로 더합니다.

그림은 각 작업의 공개 페이지와 팀 사이트, 저장소, 게임 배포 페이지의 화면입니다. SwapStay 화면 속 사진은 화면에 출처가 적힌 CC0 사진이고, SoundVisualizer 체험 화면 속 사진은 팀 사이트에 출처를 밝힌 Unsplash 사진입니다.

링크 미리보기 그림(`assets/img/og.jpg`, 1200×630)은 첫 화면을 그 크기로 캡처한 것입니다. 첫 화면의 이름이나 소개 문장을 바꾸면 다시 만듭니다.

## 글꼴과 색

- 큰 글자: [Imbue](https://fonts.google.com/specimen/Imbue) (Google Fonts, SIL OFL)
- 본문: [Pretendard](https://github.com/orioncactus/pretendard) (jsDelivr, SIL OFL)
- 색은 `assets/css/site.css` 맨 위의 `--bg`(남색 `#1a2039`)와 `--ink`(분홍 `#f9a3c0`)에서 정합니다.

## 배포

`main`에 push하면 GitHub Pages가 빌드합니다. 저장소 Settings → Pages에서 Source를 "Deploy from a branch", 브랜치를 `main` / `(root)`로 둡니다.
