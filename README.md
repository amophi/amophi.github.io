# amophi.github.io

김도환의 포트폴리오 사이트입니다. 모양은 GitHub 프로필 README([amophi/amophi](https://github.com/amophi/amophi))와 같고, 프로젝트마다 역할 · 기간 · 잰 값 · 구현 내용을 자세히 적은 페이지가 있습니다. Jekyll로 만들었고, GitHub Pages가 `main` 브랜치를 그대로 빌드합니다.

- 사이트: <https://amophi.github.io>
- GitHub 프로필: <https://github.com/amophi>

## 구성

| 위치 | 내용 |
|---|---|
| `index.html` | 홈: 머리글, 연결 배지, About Me, Experience, Tech Stack, Projects 표, Before → After, Awards, Certifications |
| `_projects/*.md` | 프로젝트 한 개가 파일 한 개입니다. 머리말만 채우면 `/work/<파일 이름>/` 페이지가 생기고 홈 표에도 나옵니다 |
| `_data/figures.yml` | 측정 전후 값. 홈의 Before → After 표와 각 프로젝트 페이지의 '측정 전후' 표가 함께 씁니다 |
| `_data/records.yml` | 경력(`experience`), 수상(`awards`: 메달 그림 문자, 상, 대회, 주최, 날짜, 프로젝트), 자격 · 어학 |
| `_layouts/project.html` | 프로젝트 페이지 틀 |
| `_includes/rows.html` | 홈 Projects 표의 줄 |
| `assets/css/site.css` | GitHub README 와 같은 글꼴 · 색 · 표 모양. 밝은 · 어두운 테마를 따릅니다 |
| `assets/badges/` | 배지 그림. 프로필 저장소에서 복사한 것입니다 |
| `assets/img/` | 머리글 그림, 화면 그림(WebP), 링크 미리보기 그림 |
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

## 프로젝트 추가하기

1. `_projects/<주소에 쓸 이름>.md`를 만들고 머리말을 채웁니다. 가까운 프로젝트의 파일을 복사해 고치면 빠릅니다.
2. `category`에 따라 홈의 어느 표에 들어갈지 정해집니다: `현장실습` → Internship, `앱` · `도구` → App · Desktop · Tool, `웹` → Web, `대회` → AI · Robotics, `게임` → Game. 표 안의 순서는 `order`입니다.
3. 고치기 전과 뒤를 잰 값이 있으면 `_data/figures.yml`에 줄을 더합니다.

### 머리말 항목

| 항목 | 뜻 |
|---|---|
| `title` | 이름. 홈 표와 페이지 제목에 씁니다 |
| `order`, `year`, `category` | 순서(홈 표와 페이지 아래 이전 · 다음), 연도, 종류 |
| `tag`, `tech` | 홈 표에서 이름 아래 작은 글씨(예: `MEVI · 공동 개발`)와 스택 칸(`, `로 나눈 목록) |
| `contrib`, `private` | 내 기여도: `{ pct: "68.0%", commits: "259/381" }`(저장소가 둘이면 `name`을 붙여 두 줄), 비공개 저장소면 `private: true`(🔒) |
| `description`, `summary` | 한 줄 소개(검색과 링크 미리보기에도 쓰입니다), Overview 문단 |
| `role`, `team`, `period`, `status` | 역할, 인원, 기간, 상태. 홈 표에서는 `description` 뒤에 `status`가 붙습니다 |
| `metrics` | Numbers 표: `{ value: "433개", label: "자동 시험 추가" }` |
| `highlights` | What I Built 목록 |
| `challenges` | Problems & Fixes: `{ problem: "...", solution: "..." }` |
| `stack`, `links` | Tech Stack 목록, Links: `{ label: "저장소", url: "https://..." }` |
| `specimen` | 예시 한 개를 표로 보일 때(MARC 2026의 Command Example): `{ sentence, note, parts: [{ k, v }] }` |
| `cover`, `cover_w`, `cover_h`, `cover_alt`, `cover_caption` | 맨 위 큰 그림(`assets/img/`의 파일 이름, 확장자 없이). 로고처럼 테두리가 없어야 하면 `cover_fit: contain` |
| `gallery`, `gallery_caption` | Screens의 두 칸 그림 묶음: `{ src, alt, w, h, span: true }` (`span`은 한 줄 전체) |
| `strip` | 휴대폰 화면처럼 세로로 긴 그림 묶음: `{ src, alt, w, h }`. `cover`가 없으면 맨 위에 나옵니다 |
| `figures` | 흰 바탕 그림(제품 소개 그림 등) |

### 측정 전후

```yaml
- { work: HERB, slug: herb, metric: "관리자 대시보드 응답", before: "13.9", after: "0.18", unit: "초", year: 2026 }
```

- `slug`는 `_projects`의 파일 이름입니다. 그 프로젝트 페이지에도 같은 줄이 나옵니다.
- 천 단위 쉼표처럼 숫자와 다르게 적어야 하면 `before_label`, `after_label`을 씁니다.

## 배지와 머리글

`assets/badges/`와 `assets/img/header-ko-*.svg`는 프로필 저장소 `amophi/amophi`의 `assets/`에서 복사한 것입니다. 배지는 그 저장소의 `tools/badges.py`가 만듭니다. 배지 모양을 바꾸면 그 저장소에서 다시 만든 뒤 여기로 복사합니다. `link-github.svg`는 같은 도구의 `flat_badge`로 만든 사이트 전용 배지입니다.

## 그림

`assets/img/`에는 줄인 WebP만 둡니다. 원본은 `tools/sources/`에 두고 커밋하지 않습니다.

```bash
python tools/prep_images.py      # Pillow가 필요합니다
```

새 그림은 스크립트의 `JOBS` 표에 `이름: (원본 파일, 최대 폭, 자를 영역)`으로 더합니다.

그림은 각 프로젝트의 공개 페이지와 팀 사이트, 저장소, 게임 배포 페이지의 화면입니다. SwapStay 화면 속 사진은 화면에 출처가 적힌 CC0 사진이고, SoundVisualizer 체험 화면 속 사진은 팀 사이트에 출처를 밝힌 Unsplash 사진입니다.

링크 미리보기 그림(`assets/img/og.jpg`, 1200×630)은 홈 첫 화면을 밝은 테마로 그 크기만큼 캡처한 것입니다. 홈 위쪽을 바꾸면 다시 만듭니다.

## 배포

`main`에 push하면 GitHub Pages가 빌드합니다. 저장소 Settings → Pages에서 Source를 "Deploy from a branch", 브랜치를 `main` / `(root)`로 둡니다. 빌드가 실행기를 기다리는 동안 다시 push하면 앞 빌드가 취소되니, 끝난 뒤에 올립니다.
