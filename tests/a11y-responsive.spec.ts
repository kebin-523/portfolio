import { test, expect } from "@playwright/test";

test("375px 폭에서 가로 스크롤 없음", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const url of ["/", "/projects/kokkok"]) {
    await page.goto(url);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over, url).toBeLessThanOrEqual(0);
  }
});

test.describe("동작 줄이기", () => {
  test.use({ reducedMotion: "reduce" });
  test("역량 카드와 프로젝트 카드가 스크롤 없이 모두 펼쳐져 보임", async ({ page }) => {
    await page.goto("/");
    const caps = page.locator("#hero [data-card]");
    for (let i = 0; i < 3; i++) {
      await caps.nth(i).scrollIntoViewIfNeeded();
      await expect(caps.nth(i)).toBeInViewport();
      expect(await caps.nth(i).evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    }
    const cards = page.locator("#projects [data-project]");
    await expect(cards).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await cards.nth(i).scrollIntoViewIfNeeded();
      await expect(cards.nth(i)).toBeInViewport();
    }
    const boxes = await Promise.all([0, 1, 2].map((i) => cards.nth(i).boundingBox()));
    expect(boxes[1]!.y).toBeGreaterThan(boxes[0]!.y + boxes[0]!.height - 1);
  });
});

test("상세 → 뒤로 가기 뒤에도 프로젝트 카드가 보임", async ({ page }) => {
  await page.goto("/");
  await page.locator('#projects [data-project="kokkok"]').getByRole("link", { name: "케이스 스터디 보기" }).click();
  await expect(page).toHaveURL(/\/projects\/kokkok$/);
  await page.goBack();
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await expect(page.locator('#projects [data-project="kokkok"] h3')).toBeInViewport();
});
