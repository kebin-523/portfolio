import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/projects/majung");
});

test("마중 상세: 머리말과 섹션 순서", async ({ page }) => {
  const main = page.locator("main");
  await expect(main.getByText("1차 프로젝트", { exact: true })).toBeVisible();
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("마중");
  await expect(main.getByText("마중 나가는 사람에게 \"지금 언제 나가야 하는지\" 알려 주는 모바일 웹 서비스", { exact: false })).toHaveCount(1);
  await expect(main.locator("section > h2")).toHaveText(["문제", "내 역할 · 판단", "과정", "결과", "배운 점", "링크"]);
  await expect(main.getByText(/^0[1-6]$/)).toHaveCount(0); // 섹션 번호 없음
});

test("마중 상세: 문제 섹션", async ({ page }) => {
  const sec = page.locator("section", { has: page.getByRole("heading", { name: "문제", exact: true }) });
  await expect(sec.getByText("\"비행기 도착 시간은 늦어지기도, 빨라지기도 한다. 마중객은 그때마다 직접 계산해야 했다.\"")).toBeVisible();
  for (const t of ["누가", "어떤 상황에서", "왜 불편했나"]) await expect(sec.getByText(t, { exact: true })).toBeVisible();
  await expect(sec.locator("[data-stat] strong")).toHaveText(["66.7%", "54.5%", "54.5%"]);
  await expect(sec.getByText("마중 경험자 설문 결과", { exact: false })).toBeVisible();
});

test("마중 상세: 역할과 과정", async ({ page }) => {
  await expect(page.getByText("역할: 기획 · 디자인 · 개발 · 개인 프로젝트")).toBeVisible();
  for (const t of ["앱 대신 모바일 웹", "푸시 알림은 2차로", "빨간 경고 대신 차분한 Dusk Blue", "보딩패스 모양 + 시간 순서 블록"])
    await expect(page.getByRole("heading", { name: t })).toBeVisible();
  await expect(page.locator("[data-ai] li")).toHaveCount(3);
  await expect(page.locator("[data-mine] li")).toHaveCount(3);
  await expect(page.getByText("확인 필요")).toHaveCount(0);
});

test("마중 상세: 결과는 brand.md 숫자", async ({ page }) => {
  const sec = page.locator("section", { has: page.getByRole("heading", { name: "결과", exact: true }) });
  await expect(sec.locator("[data-stat] strong")).toHaveText(["100%", "79초 → 42초", "4.32 / 5"]);
  await expect(sec.getByText("과업 성공률 (11명 중 11명)")).toBeVisible();
  await expect(sec.getByText("항공편 검색부터 출발 시각 확인까지 (기존 방식 → 마중)")).toBeVisible();
  await expect(sec.getByText(/10명 중 10명|52초/)).toHaveCount(0);
  await expect(sec.locator("[data-compare] tr")).toHaveCount(4);
  await expect(sec.getByText("532건 통과 (11/2 기준)")).toBeVisible();
});

test("마중 상세: 배운 점", async ({ page }) => {
  await expect(page.getByText("계산이 맞아도, 사용자가 언제 확인한 값인지 알 수 있어야 해요.")).toBeVisible();
  await expect(page.getByText("실패에서 고친 것", { exact: false })).toBeVisible();
  await expect(page.getByText("다음에 할 것", { exact: false })).toBeVisible();
});

test("마중 상세: 링크와 하단 이동", async ({ page }) => {
  const gh = page.getByRole("link", { name: "GitHub ↗" });
  await expect(gh).toHaveAttribute("href", "https://github.com/kebin-523/majung-project");
  await expect(gh).toHaveAttribute("target", "_blank");
  const site = page.getByRole("link", { name: "배포 사이트 ↗" });
  await expect(site).toHaveAttribute("href", "https://majung-project.netlify.app/");
  await expect(site).toHaveAttribute("target", "_blank");
  await expect(page.getByText("시연 영상 · 준비 중")).toBeVisible();
  await expect(page.getByRole("link", { name: /시연 영상/ })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "← 홈으로" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "다음 프로젝트: 콕콕 →" })).toHaveAttribute("href", "/projects/kokkok");
});

test("마중 상세: 이미지 두 장 로드", async ({ page }) => {
  const imgs = page.locator("main img");
  await expect(imgs).toHaveCount(2);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test("마중 상세: 375px에서 가로 스크롤 없음", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/projects/majung");
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over).toBeLessThanOrEqual(0);
});
