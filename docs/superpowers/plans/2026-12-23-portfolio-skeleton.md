# 포트폴리오 사이트 뼈대 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 메인 페이지(첫 화면 · 프로젝트 · 소개 · 연락)와 케이스 상세 뼈대 2개를 Next.js로 만든다.

**Architecture:** App Router 정적 페이지. 토큰은 `src/app/globals.css` 한 곳(DESIGN.md 9장 그대로), 섹션마다 컴포넌트 + CSS Module. 움직이는 두 섹션(Hero, ProjectStack)과 제목 등장만 클라이언트 컴포넌트로 GSAP/스크롤을 쓴다. 프로젝트 데이터는 `src/content/projects.ts` 하나를 카드와 상세가 같이 쓴다.

**Tech Stack:** Next.js 16.5.3, React 19, TypeScript, CSS Modules, gsap 3.15.1 + @gsap/react 2.1.2, @playwright/test 1.66.1

**Spec:** `docs/superpowers/specs/2026-12-23-portfolio-skeleton-design.md` (시안 원본: `docs/superpowers/specs/mockups/*.html`)

## Global Constraints

- 색·글자 크기·여백·모서리는 `globals.css`의 토큰만 쓴다. 컴포넌트 CSS에 hex/rgb 값 금지(`scripts/check-tokens.mjs`가 검사).
- 굵기는 400·500만. 그림자·그라데이션·blur 금지.
- 움직임은 DESIGN.md 6장 네 가지만. `prefers-reduced-motion: reduce`이면 모두 끄고 위아래로 펼친다.
- 화면 문구는 brand.md와 스펙에 있는 것만. 섹션 번호 없음. 푸터 없음.
- 글꼴: `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`
- `word-break: keep-all`, 본문 한 줄 최대 640px.

## Review Focus

- 375px 폭에서 가로 스크롤이 생기지 않아야 한다 → Task 5 테스트
- 동작 줄이기를 켜면 역량 카드 3장·프로젝트 카드 3장이 모두 보여야 한다 → Task 5 테스트
- 상세 페이지에서 메뉴로 메인 섹션에 돌아갈 수 있어야 한다(`/#projects`) → Task 4 테스트
- 메인 ↔ 상세 이동 뒤 ScrollTrigger가 남아 고정이 깨지지 않아야 한다 → `useGSAP` 정리, Task 5 테스트(상세 → 뒤로 → 카드 보임)
- 없는 프로젝트 주소(`/projects/foo`)는 404 → Task 4 테스트

---

### Task 1: 프로젝트 골격 + 토큰 + 레이아웃 + 메뉴

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `.gitignore`, `playwright.config.ts`, `scripts/check-tokens.mjs`
- Create: `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/components/Nav.tsx`, `Nav.module.css`
- Create: `public/projects/{kokkok,majung}/{1,2,3}.png` (`image/*.png`에서 복사)
- Test: `tests/smoke.spec.ts`

**Interfaces:**
- Produces: CSS 변수(DESIGN.md 9장 이름 그대로), `<Nav />`, `.container` 전역 클래스(최대 1240px, 좌우 `--gutter`)

- [ ] 테스트: `/` 제목이 "김은빈 · 프로덕트 디자이너", 메뉴 링크 `프로젝트`·`소개`·`연락`의 href가 `/#projects`·`/#about`·`/#contact`, "본문으로 건너뛰기" 링크 존재
- [ ] 실행해 실패 확인 → 구현 → 통과 확인
- [ ] `npm run check:tokens`가 컴포넌트 CSS의 hex/rgb를 잡는지 확인
- [ ] 커밋

### Task 2: Hero (첫 화면)

**Files:** Create `src/components/Hero.tsx`, `Hero.module.css`, `src/content/site.ts`(Hero 문구, 역량 3개, 소개·연락 문구)

- 시안 `mockups/hero.html` 그대로 옮김: 360vh, sticky, 14/38/62%, 0.9s `cubic-bezier(.22,1.35,.4,1)`, -6°/5°/-2°, 단어 0.04s/0.6s, 진행 점, 안내 문구.
- [ ] 테스트: Hero 세 줄 문구, "프로덕트 디자이너 김은빈", 역량 이름 3개와 대표 증거 3개 존재, 스크롤 끝(hero 62% 이후)에서 카드 3장에 `data-on="true"`
- [ ] 실패 → 구현 → 통과 → 커밋

### Task 3: 프로젝트 스택 + 섹션 제목

**Files:** Create `src/content/projects.ts`, `src/components/SectionTitle.tsx`(+css), `src/components/ProjectStack.tsx`(+css), `src/components/CaseCursor.tsx`

**Interfaces:**
- Produces: `type Project = { slug: 'kokkok'|'majung'; name: string; oneLine: string; color: string /* CSS var */; result: { value: string; source: string }; tags: string[]; images: { src: string; alt: string }[] }`, `projects: Project[]`, `getProject(slug: string): Project | undefined`
- Produces: `<SectionTitle id muted main />` (h2, 단어 등장 0.04s/0.6s, 화면 진입 시 1회)
- 스택: 시안 `mockups/projects.html` 그대로(15°, 40px, 30px, 1.0배, pin `top 96px`), 커서 0.35/0.3/0.25s, pointer:fine만.
- [ ] 테스트: 카드 순서 콕콕 → 마중 → Coming soon, 콕콕 카드 링크 `/projects/kokkok`, 성과 "2개 → 1개"/"79초 → 42초"와 출처 문구, Coming soon에 링크 없음, 이미지 6장 로드
- [ ] 실패 → 구현 → 통과 → 커밋

### Task 4: 소개 · 연락 · 상세 페이지

**Files:** Create `src/components/About.tsx`(+css), `src/components/Contact.tsx`(+css), `src/app/projects/[slug]/page.tsx`(+css)

- 소개: 스펙 4-5 문구 그대로. 연락: `mailto:kev00@naver.com`, `https://github.com/kebin-523`(새 탭).
- 상세: `generateStaticParams`로 두 slug, `dynamicParams = false`, 없는 slug는 `notFound()`. 이름 h1 + 한 줄 + 색 띠 + 여섯 단계 h2.
- [ ] 테스트: 도구 4개, 단계 4개, 소개 오른쪽에 "마중"/"콕콕" 없음, 연락 링크 두 개 href, `/projects/majung`에 여섯 단계 제목, `/projects/foo` 404, 상세 메뉴 `프로젝트` → `/#projects`
- [ ] 실패 → 구현 → 통과 → 커밋

### Task 5: 반응형 · 동작 줄이기 · 마무리 검증

- [ ] 테스트: 375×812에서 `scrollWidth <= clientWidth`, reduced-motion 컨텍스트에서 역량 카드 3장·프로젝트 카드 3장 모두 보임, 상세 → 뒤로가기 뒤 프로젝트 카드 보임
- [ ] `npm run build`, `npm run check:tokens`, `npx playwright test` 모두 통과
- [ ] 375px·1440px 스크린샷으로 시안과 비교
- [ ] 커밋
