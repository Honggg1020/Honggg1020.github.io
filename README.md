# Seokjin Hong · 보안 연구 포트폴리오

소프트웨어 취약점 연구와 AI for Security에 관심 있는 학부생의 프로젝트, 연구 기록, Write-up과 CV를 관리하는 정적 사이트입니다. Astro 7, TypeScript, Markdown Content Collections를 사용합니다. 결과물은 `dist/`에 생성되며, 정적 호스팅만 있으면 동작합니다.

## 자주 하는 작업

| 할 일 | 수정할 곳 | 반영 위치 |
|---|---|---|
| 학기별 평점·이수 학점 갱신 | [src/config/site.ts](src/config/site.ts)의 `education` | 홈 터미널, About, CV, 인쇄본 |
| 소개·관심 분야·기술·GitHub 변경 | [src/config/site.ts](src/config/site.ts) | 프로필, 메타데이터, CV 등 |
| 프로젝트 소개·역할·진행 상황 수정 | [src/content/projects/](src/content/projects/) | 프로젝트 목록·상세, 홈, About, CV |
| 수상·CTF 기록 추가 | [src/content/achievements/](src/content/achievements/) | Awards & CTF, 홈, About, CV |
| 공개 연구 기록 추가 | [src/content/research/](src/content/research/) | Research, Recent Posts, RSS, 사이트맵 |
| 공개 풀이 추가 | [src/content/writeups/](src/content/writeups/) | Write-ups, Recent Posts, RSS, 사이트맵 |

**공개할 수 없는 정보는 저장소 밖에서 작성하세요.** `draft: true`는 사이트의 공개 경로와 목록에서 제외하는 설정입니다. 공개 GitHub 저장소에 커밋하면 원본과 Git 이력은 열람할 수 있습니다. `public/` 파일은 글의 공개 여부와 관계없이 그대로 배포됩니다.

## 실행과 검사

Node.js 24 LTS(24.15 이상 **24.x**)와 npm, Git이 필요합니다. `.nvmrc`는 Node 24를 지정합니다. Node.js를 새로 설치하는 경우 [공식 배포판](https://nodejs.org/en/download)에서 npm이 포함된 버전을 사용합니다. 모든 명령은 `package.json`이 있는 저장소 루트에서 실행합니다.

```sh
node --version
npm --version
npm ci
npm run dev
```

터미널에 표시된 로컬 주소를 엽니다. 기본 포트는 `4321`입니다. 포트를 지정하려면 `npm run dev -- --host 127.0.0.1 --port 4322`를 사용합니다. 일반 실행은 Ctrl+C로 종료합니다. [Astro CLI의 백그라운드 모드](https://docs.astro.build/en/reference/cli-reference/#--background)에서는 `npm run dev -- status`, `npm run dev -- logs`, `npm run dev -- stop`으로 관리합니다. `preview`에도 같은 하위 명령이 있습니다.

```sh
npm run check
npm run build
npm test
npm run preview -- --host 127.0.0.1 --port 4323
```

- `npm run verify`는 위의 타입 검사, 정적 빌드, 결과물 검사를 한 번에 실행합니다. GitHub Actions도 이 명령을 사용합니다.
- `npm test`는 직전 `dist/`의 페이지, 내부 경로와 앵커, 정적 자산, SEO·RSS, 설정과 표시값의 일치 여부, Markdown 처리 등을 확인합니다. 내용 수정 후에는 `npm run verify`를 실행합니다.
- `preview`는 이미 생성된 `dist/`만 제공합니다. 수정한 내용은 다시 빌드해야 보입니다. 개발 서버가 첫 글 추가를 감시하는 동안 빈 폴더 알림이 보일 수 있습니다. 정적 빌드는 빈 컬렉션을 지원합니다.
- 이 사이트와 GitHub Pages에는 API 키, 데이터베이스, 별도 서버, 방문자 추적 스크립트가 필요하지 않습니다.

## 학업 정보와 CV

[중앙 설정](src/config/site.ts) 상단의 `education`만 수정합니다. `cumulativeGPA`와 `majorGPA`는 두 자리 소수를 유지하는 문자열이고 `scale`은 기준 만점입니다. `credits`는 이수 학점 정수, `asOf`는 `YYYY-MM` 형식의 기준 월입니다. 홈은 간략한 영문 표기, About과 CV는 한글 항목과 기준 월을 공유합니다. 별도 페이지에 값을 복사하지 않습니다.

`/cv/`의 **Print / Save PDF**를 누릅니다. 인쇄 미리보기에서 A4 세로, 배율 100%, 브라우저의 머리글·바닥글 끄기를 권장합니다. 테마와 관계없이 인쇄용 흰 바탕이 적용됩니다. 정보가 늘면 페이지 나눔과 잘림을 점검합니다.

다운로드를 제공하려면 공개 승인된 PDF를 `public/assets/`에 넣고 `profile.cvPDF`를 `'/assets/cv.pdf'`처럼 지정합니다. 영문·숫자·하이픈·밑줄로 된 파일명과 소문자 `.pdf`를 사용합니다. 기존 파일이 있을 때만 링크가 나타납니다. 이미 저장된 PDF는 설정 변경 시 자동 갱신되지 않으므로 다시 인쇄해야 합니다. 게시를 중단할 때는 설정과 공개 파일을 함께 확인합니다.

## 글을 추가하는 순서

1. 공개할 수 있는 최종 원고를 준비합니다. CTF·Wargame은 운영 규정, 대회 종료, 공개 가능 시점과 문제 저작권을 확인합니다. 연구 기록은 공개 허용 범위와 조율한 공개 일정을 먼저 확인합니다.
2. [templates](templates/)의 파일을 해당 컬렉션에 복사합니다. 영문 소문자와 하이픈으로 간결한 이름을 붙입니다. 예를 들어 `src/content/research/topic.md`는 `/research/topic/`이 됩니다. 하위 폴더도 URL에 반영됩니다.
3. 앞부분의 YAML을 채웁니다. `YYYY-MM-DD`와 `YYYY` 자리에는 실제 날짜와 연도를 입력합니다. 사용하지 않는 선택 필드는 주석으로 두거나 지웁니다. `tags`에는 문자열 배열을 씁니다. 숫자로만 이루어진 결과나 태그는 따옴표로 감쌉니다.
4. 공개 검토가 끝난 파일만 `draft: false`로 바꿉니다. 기본값은 `true`입니다. 로컬 화면을 확인하려면 공개해도 되는 원고에 한해 로컬에서 `false`로 전환하고 커밋 전 다시 확인합니다. 날짜는 정렬용이며 미래 날짜만으로 예약 발행되지 않습니다.
5. `npm run verify`와 미리보기로 확인한 뒤, 검토한 파일만 선택하여 커밋합니다.

### Write-up

```sh
cp templates/writeup.md src/content/writeups/topic.md
```

[Write-up 템플릿](templates/writeup.md)에는 문제 개요부터 학습 내용과 참고 자료까지 10개 항목이 있습니다. 원고에 맞게 조정합니다. `title`, `description`, `date`, `category`, `tags`, `draft`를 점검하고, 필요하면 `updatedDate`, `difficulty`, `platform`, `challengeUrl`을 설정합니다.

기본 분야는 `System Hacking`, `Web Hacking`, `Reverse Engineering`입니다. `Cryptography`와 `Miscellaneous`도 지원합니다. 실제 게시물이 있을 때만 카테고리와 태그 필터가 표시됩니다. 링크가 없는 항목의 버튼은 생성하지 않습니다.

### Research

```sh
cp templates/research.md src/content/research/topic.md
```

[Research 템플릿](templates/research.md)의 `category`는 자유롭게 정합니다. Software Vulnerability Research, 1-Day Vulnerability Analysis, Open-source Vulnerability Validation, AI-assisted Vulnerability Research 등 필요한 분야를 사용할 수 있습니다. `cve`, `kve`, `officialUrl`은 공개가 확인된 경우에만 설정합니다. 미공개 연구 대상, 비공개 보고서, PoC, 재현 자료, 내부 로그를 넣지 않습니다.

두 컬렉션은 작성일 내림차순으로 정렬됩니다. 최신 글 4개가 합쳐져 홈에 나오고 `/rss.xml`에는 전체 공개 글이 반영됩니다. 같은 컬렉션의 앞뒤 글을 자동으로 연결합니다. 새 글이 없을 때 홈의 Recent Posts는 숨겨집니다. 장문 페이지의 `data-pagefind-body` 및 `data-pagefind-ignore`는 향후 정적 검색 도입을 위한 범위 표시입니다. 현재 검색 서비스나 검색창은 없습니다.

### 이미지, 표와 코드

승인된 이미지를 `public/images/`에 넣고 Markdown에서 루트 기준으로 참조합니다. 영문·숫자·하이픈·밑줄을 권장합니다. 단독 이미지의 제목은 캡션이 됩니다. 아래 사진 경로는 문법 설명용입니다. 실제 파일이 있을 때만 글에 사용합니다.

~~~~md
## 소제목

![이미지의 핵심 내용을 설명하는 대체 텍스트](/images/figure.png "그림 설명")

| 항목 | 관찰 |
| --- | --- |
| 조건 | 확인한 내용 |

> 짧은 인용과 출처

```python
print("Hello")
```
~~~~

글 제목은 페이지에서 표시하므로 본문은 `##`부터 시작합니다. `##`와 `###`는 목차에 들어갑니다. 언어명이 있는 코드 블록은 Shiki로 강조되며 복사 버튼과 가로 스크롤이 붙습니다. 클립보드 사용이 제한되면 코드가 선택되어 직접 복사할 수 있습니다.

내부 링크는 `[소개](/about/)`처럼 루트 경로로 씁니다. 외부 링크는 HTTPS만 사용합니다. 원시 HTML과 스크립트는 허용하지 않으며, 정제 후에 코드 강조를 적용합니다. 승인한 로컬 이미지의 확장자는 `png`, `jpg`, `jpeg`, `gif`, `webp`, `avif`, `svg`를 지원합니다. 신뢰할 수 없는 SVG·문서 파일은 검토 없이 올리지 않습니다. 캡처와 이미지의 연락처, 계정, 인증 정보와 위치 메타데이터를 점검합니다.

## 프로젝트와 대회

### 프로젝트

```sh
cp templates/project.md src/content/projects/project-name.md
```

[프로젝트 템플릿](templates/project.md)에서 `title`, `shortName`, `type`, `status`, `role`, `description`, `summaryEN`, `contribution`을 작성합니다. 팀의 목적과 본인이 맡은 일을 구별하고 확인한 진행 상태만 씁니다. 선택 필드 `cvNote`는 CV의 보충 설명, `activity`는 활동 이력입니다. `repository`에는 공개가 확인된 HTTPS URL만 입력합니다.

`featured: true`인 공개 프로젝트는 홈과 터미널에 노출됩니다. `order`가 작을수록 먼저 나오며 동순위는 최신 날짜가 우선합니다. 본문만으로 새 프로젝트 상세 페이지를 만들 수 있습니다. 전용 도표가 필요 없는 경우 `figures`와 `illustration`은 생략합니다. 기존 도표는 [RUBY](src/content/projects/ruby.md)와 [AVRS](src/content/projects/avrs.md)의 `figures[].after`가 해당 본문의 정확한 `##` 제목을 참조합니다. 제목을 바꿀 때 두 곳을 함께 수정하세요. 실험 수치의 원본은 RUBY의 `experiment`입니다. 평가 조건과 팀 단위 결과의 범위를 함께 관리합니다.

### 수상 및 CTF

```sh
cp templates/achievement.md src/content/achievements/year-competition.md
```

[대회 템플릿](templates/achievement.md)에서 `competitionName`, 정수 `year`, `teamName`, `result`, `type`을 입력합니다. 공식 수상만 `award`, 순위와 전체 문제 해결은 `competition`으로 설정합니다. `phase`에 단계, `result`에 해당 단계의 결과를 적으면 중복 표기를 막을 수 있습니다. `authority`에는 확인한 상훈명만 씁니다.

`date`, `resultEN`, `description`, `officialUrl`, `certificateImage`는 선택입니다. 공개할 증빙이 있다면 개인 정보를 가린 뒤 `public/images/`에 넣고 `/images/파일명`을 참조합니다. `featured: true`이면 홈에 요약됩니다. CV와 About의 활동은 같은 데이터를 읽습니다.

## GitHub Pages 운영

목표 저장소는 `Honggg1020/Honggg1020.github.io`입니다. 사용자 사이트는 [도메인 루트](https://honggg1020.github.io/)에서 서비스하도록 구성되어 있습니다. 이 주소가 실제로 공개되는 시점은 GitHub Pages 배포 성공 후입니다.

### 첫 배포 전

1. 저장소와 브랜치, 로그인 계정 및 기존 Pages 설정을 확인합니다. 이미 있는 저장소의 파일이나 기록을 덮어쓰지 않습니다.
2. 콘텐츠와 학업 정보, 팀 실적, 프로젝트 인용 범위, 전체 파일 목록 및 커밋 작성자 표시를 검토합니다. **소유자가 공개 내용을 확인하고 승인한 뒤** 공개 저장소를 만들고 배포를 시작합니다.
3. [GitHub Pages 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)의 Settings → Pages → Build and deployment → Source에서 GitHub Actions를 선택합니다. 새 저장소에서 기본 브랜치가 생긴 후 설정이 가능하면 첫 푸시 후 설정하고 Actions에서 워크플로를 다시 실행합니다.
4. `origin`을 목표 저장소로 설정하고 `main` 브랜치에 푸시합니다. 일반 GitHub 인증 환경을 사용합니다. 토큰을 URL이나 설정 파일에 넣지 않습니다.

프로젝트 사이트(예를 들어 `/portfolio/`)로 바꾸면 [배포 설정](src/config/deployment.mjs)의 `origin`은 도메인으로 유지하고, 로컬과 워크플로의 build 작업에 동일한 `SITE_BASE=/portfolio/`를 지정합니다. 경로는 한 번만 붙입니다. CSS, 내비게이션, Markdown 이미지, RSS와 사이트맵까지 다음 명령으로 확인할 수 있습니다.

```sh
SITE_BASE=/portfolio/ npm run verify
SITE_BASE=/portfolio/ npm run preview -- --port 4324
```

기본 사용자 사이트로 돌아올 때는 환경변수 없이 다시 빌드합니다. [Astro 배포 가이드](https://docs.astro.build/en/guides/deploy/github/)와 [GitHub의 사용자 지정 Pages 워크플로](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)를 참고하세요.

### 변경과 자동 배포

기존 원격 저장소가 연결되어 있고 게시할 내용의 검토가 끝난 경우 다음처럼 진행합니다. 파일명은 실제 경로로 바꿉니다.

```sh
git status --short
git remote -v
npm run verify
git add -- src/content/research/topic.md
git diff --cached --stat
git diff --cached
git commit -m "Update public research notes"
git push origin main
```

[deploy.yml](.github/workflows/deploy.yml)은 `main` 푸시와 수동 실행을 지원합니다. 빌드 작업은 읽기 권한만으로 `npm ci`와 `npm run verify`를 실행한 뒤 `dist/`만 업로드합니다. 배포 작업만 `pages: write`와 `id-token: write`를 사용합니다. Actions는 확인한 릴리스의 커밋으로 고정되어 있습니다. 의존성 갱신 시 버전 주석과 참조를 함께 검토합니다.

- **검사 실패** 시 Actions → Verify and deploy Pages → build 로그에서 첫 오류를 확인합니다. Node 24, `package-lock.json`, YAML 들여쓰기, 날짜, 필드명, 대소문자와 경로를 점검하고 `npm ci` 후 재검사합니다.
- **배포 실패** 시 deploy 로그와 Pages의 Source, `github-pages` 환경, 기본 브랜치와 Actions 권한을 확인합니다. 일시 오류라면 실패한 작업을 다시 실행합니다. 승인하지 않은 변경이 있으면 먼저 내용을 검토합니다.
- **배포 뒤** 홈페이지와 프로젝트 상세, 모바일 메뉴, `/cv/`, `/rss.xml`, `/sitemap-index.xml`, 임의의 누락 경로에서 404를 확인합니다.
- **수정·삭제** 시 원본 Markdown과 참조를 갱신하고, 불필요해진 공개 이미지도 사용처를 확인한 후 정리합니다. 경로가 바뀌면 외부 링크가 끊길 수 있습니다. 재빌드 후 RSS와 사이트맵에서 이전 항목이 빠졌는지 확인합니다. 파일 삭제만으로 Git 이력이나 이미 퍼진 사본은 사라지지 않습니다.

## 코드와 디자인

- `src/content.config.ts`가 Markdown 스키마를, `src/lib/content.ts`가 공개 필터·정렬·기본 경로를 관리합니다. [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/)의 `glob` 로더를 사용합니다.
- `src/layouts/`는 공통 페이지와 글 읽기 화면, `src/components/`는 재사용 UI와 도표, `src/styles/`는 테마·장문·인쇄 스타일입니다.
- `src/lib/markdown.mjs`가 Markdown 처리와 정제를 담당합니다. 코드 강조는 [Unified 처리기](https://docs.astro.build/en/reference/markdown-processors/unified/)에서 정제 후 적용합니다.
- `public/assets/social.png`는 공유용 이미지입니다. 이름이나 대표 문구가 바뀌면 이미지도 함께 검토합니다. 로컬 제공 글꼴의 라이선스는 [font-licenses.txt](public/assets/font-licenses.txt)에 있습니다.
- 운영 원칙은 [AGENTS.md](AGENTS.md)에 정리했습니다.
