# kebin's digging note

프로덕트 디자이너 김은빈의 포트폴리오 웹사이트입니다.

> 근거로 문제를 정하고, 결정마다 이유를 남기며, 실제로 작동하는 서비스까지 만듭니다.

## 페이지

| 주소 | 내용 |
|---|---|
| `/` | 첫 화면(역량 카드 3장) · 프로젝트(카드 스택) · 소개 · 연락 |
| `/projects/kokkok` | 콕콕 케이스 상세 |
| `/projects/majung` | 마중 케이스 상세 |

케이스 상세는 문제 → 내 역할·판단 → 과정 → 결과 → 배운 점 → 링크 순서입니다.

## 기술

- Next.js 16 (App Router) · React 19 · TypeScript
- CSS Modules + 디자인 토큰(CSS 변수)
- GSAP ScrollTrigger: 프로젝트 카드 스택, 커서, 섹션 제목 등장
- Playwright: 화면 테스트
- 글꼴: Pretendard

## 시작하기

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev          # http://localhost:3000
```

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드한 사이트 실행 |
| `npm test` | Playwright 테스트(빌드 후 3100 포트에서 실행) |
| `npm run check:tokens` | 디자인 규칙 검사 |

처음 테스트를 돌리기 전에 `npx playwright install chromium`으로 브라우저를 한 번 설치하세요.

## 문구와 내용 고치기

화면에 보이는 문장은 코드가 아니라 `src/content/`에 모여 있습니다.

| 파일 | 내용 |
|---|---|
| `src/content/site.ts` | 메뉴 이름, 첫 화면 문구, 역량 카드, 섹션 제목, 소개, 연락처 |
| `src/content/projects.ts` | 프로젝트 카드(이름, 한 줄, 성과 숫자, 태그, 대표 이미지) |
| `src/content/cases/majung.ts` | 마중 케이스 상세 |
| `src/content/cases/kokkok.ts` | 콕콕 케이스 상세 |
| `src/content/cases/types.ts` | 케이스 상세 데이터 형식 |

이미지는 `public/projects/<프로젝트>/`에 있습니다. `image/` 폴더는 원본 보관용입니다.

## 디자인 규칙

- 문구와 내용은 [`brand.md`](brand.md), 화면 값은 [`DESIGN.md`](DESIGN.md)를 따릅니다.
- 색 · 글자 크기 · 여백 · 모서리 값은 [`src/app/globals.css`](src/app/globals.css)의 토큰에만 있습니다. 컴포넌트 CSS에는 색 값을 직접 쓰지 않습니다.
- `npm run check:tokens`는 다음을 찾아 알려 줍니다: 컴포넌트 CSS 속 색 값, 굵기 600·700, 그림자·그라데이션·흐림 효과.
- 움직임은 DESIGN.md 6장의 네 가지(제목 등장, 역량 카드 붙기, 프로젝트 카드 스택, 케이스 스터디 커서)만 씁니다. 기기에서 '동작 줄이기'를 켜면 모두 꺼지고 내용이 위아래로 펼쳐집니다.

## 폴더 구조

```
src/
  app/                  페이지(메인, /projects/[slug])와 전역 스타일
  components/           섹션과 공통 컴포넌트
  content/              화면 문구와 프로젝트·케이스 데이터
tests/                  Playwright 테스트
scripts/check-tokens.mjs  디자인 규칙 검사
docs/superpowers/       설계 문서, 구현 계획, 시안 원본 코드
public/projects/        사이트에서 쓰는 이미지
```

## 문서

- [사이트 뼈대 설계](docs/superpowers/specs/2026-12-23-portfolio-skeleton-design.md) · [구현 계획](docs/superpowers/plans/2026-12-23-portfolio-skeleton.md)
- [마중 케이스 상세 설계](docs/superpowers/specs/2026-12-23-majung-case-design.md)
- [콕콕 케이스 상세 설계](docs/superpowers/specs/2026-12-23-kokkok-case-design.md)
- [위임 로그](docs/위임로그/김은빈.md): AI와 나눠 일한 방식과 검증 기록

## 연락

- 이메일: kev00@naver.com
- GitHub: [kebin-523](https://github.com/kebin-523)
