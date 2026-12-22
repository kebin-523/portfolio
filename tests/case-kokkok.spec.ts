import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/projects/kokkok");
});

test("콕콕 상세: 머리말과 섹션 순서", async ({ page }) => {
  const main = page.locator("main");
  await expect(main.getByText("2차 프로젝트 · 개인 프로젝트", { exact: true })).toBeVisible();
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("콕콕");
  await expect(main.getByText("콕콕 찍으면, 그날의 코스가 완성돼요.", { exact: false })).toHaveCount(1);
  await expect(main.locator("section > h2")).toHaveText(["문제", "내 역할 · 판단", "과정", "결과", "배운 점", "링크"]);
  // 레퍼런스의 작업 메모는 없음(CLAUDE.md 규칙 인용 속 "[확인 필요]는 추측하지 않기"는 남김)
  await expect(main.getByText(/발표 자료에|측정 지표 없음|추가 필요|직접 작성|기간 확인/)).toHaveCount(0);
});

test("콕콕 상세: 문제 섹션의 안내 상자", async ({ page }) => {
  const sec = page.locator("section", { has: page.getByRole("heading", { name: "문제", exact: true }) });
  await expect(sec.getByText("\"단톡방과 지도앱을 오가며 열심히 정한 약속, 당일이 되면 다시 찾고 있었다.\"")).toBeVisible();
  for (const t of ["누가", "어떤 상황에서", "왜 불편했나"]) await expect(sec.getByText(t, { exact: true })).toBeVisible();
  await expect(sec.getByRole("heading", { name: "기존 서비스는 정하는 데서 끝나요" })).toBeVisible();
  await expect(sec.locator("[data-stat]")).toHaveCount(0);
});

test("콕콕 상세: 역할과 과정", async ({ page }) => {
  await expect(page.getByText("역할: 기획 · 디자인 · 개발 · 개인 프로젝트")).toBeVisible();
  for (const t of ["설치·가입 없이 링크로 참여", "히트맵 대신 추천 카드부터", "코스를 지도와 타임라인으로"])
    await expect(page.getByRole("heading", { name: t })).toBeVisible();
  await expect(page.locator("[data-ai] li")).toHaveCount(4);
  await expect(page.locator("[data-mine] li")).toHaveCount(4);
  await expect(page.getByText("[확인 필요]는 추측하지 않기", { exact: false })).toBeVisible();
});

test("콕콕 상세: 결과 비교표와 화면 3장", async ({ page }) => {
  const sec = page.locator("section", { has: page.getByRole("heading", { name: "결과", exact: true }) });
  await expect(sec.locator("[data-stat]")).toHaveCount(0);
  await expect(sec.locator("[data-compare] th")).toHaveText(["약속을 정할 때 쓰는 서비스", "첫 화면", "미리 막아둔 경우", "실패에서 고친 것"]);
  await expect(sec.getByText("단톡방 + 지도앱 2개 → 콕콕 링크 1개")).toBeVisible();
  await expect(sec.locator("figcaption")).toHaveText(["시간 확정 화면", "장소 후보 + 지도", "당일 코스"]);
});

test("콕콕 상세: 배운 점", async ({ page }) => {
  await expect(page.getByText("링크 하나로 들어오는 서비스는, 기기가 바뀌어도 이어져야 해요.")).toBeVisible();
  await expect(page.getByText("한계:", { exact: false })).toBeVisible();
  await expect(page.getByText("다음에 할 것:", { exact: false })).toBeVisible();
});

test("콕콕 상세: 링크와 하단 이동", async ({ page }) => {
  const links = [
    ["GitHub ↗", "https://github.com/kebin-523/kokkok-project"],
    ["배포 사이트 ↗", "https://kokkok-nine.vercel.app/"],
    ["시연 영상 ↗", "https://drive.google.com/file/d/1ilXahapXhKeFbjczpWUFqu_eGuJx7Xoq/view?usp=drive_link"],
  ];
  for (const [name, href] of links) {
    const l = page.getByRole("link", { name });
    await expect(l).toHaveAttribute("href", href);
    await expect(l).toHaveAttribute("target", "_blank");
  }
  const pager = page.getByRole("navigation", { name: "프로젝트 이동" });
  await expect(pager.getByRole("link")).toHaveText(["← 이전 프로젝트: 마중", "홈으로"]);
  await expect(pager.getByRole("link", { name: "← 이전 프로젝트: 마중" })).toHaveAttribute("href", "/projects/majung");
  await expect(pager.getByRole("link", { name: "홈으로" })).toHaveAttribute("href", "/");
});

test("콕콕 상세: 이미지 4장 로드", async ({ page }) => {
  const imgs = page.locator("main img");
  await expect(imgs).toHaveCount(4);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test("콕콕 상세: 375px에서 가로 스크롤 없음", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/projects/kokkok");
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over).toBeLessThanOrEqual(0);
});
