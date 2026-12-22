import { test, expect } from "@playwright/test";

test("Hero: 문구와 역량 카드", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#hero");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText(
    "근거로 문제를 정하고, 결정마다 이유를 남기며, 실제로 작동하는 서비스까지 만듭니다.",
  );
  await expect(hero.getByText("프로덕트 디자이너 김은빈")).toBeVisible();
  for (const t of [
    "흐름과 정보 구조 설계", "이유가 분명한 디자인 결정", "디자인 기준의 문서화와 시스템화",
    "기존 4단계 흐름을 입력 2단계로 줄임", "히트맵 대신 추천 카드를 먼저 보여 줌",
    "입력칸 테두리 문제를 토큰 단위로 고쳐 모든 입력칸에 반영",
  ]) await expect(hero.getByText(t)).toHaveCount(1);
});

test("Hero: 스크롤 진행에 따라 카드가 한 장씩 붙음", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#hero [data-card]");
  await expect(cards).toHaveCount(3);
  await expect(cards.nth(0)).toHaveAttribute("data-on", "false");
  const scrollTo = (p: number) => page.evaluate((p) => {
    const h = document.getElementById("hero")!;
    window.scrollTo(0, h.offsetTop + (h.offsetHeight - innerHeight) * p);
  }, p);
  await scrollTo(0.2);
  await expect(cards.nth(0)).toHaveAttribute("data-on", "true");
  await expect(cards.nth(1)).toHaveAttribute("data-on", "false");
  await scrollTo(0.7);
  for (let i = 0; i < 3; i++) await expect(cards.nth(i)).toHaveAttribute("data-on", "true");
});

for (const [w, h] of [[1440, 900], [1280, 720], [375, 812]] as const) {
  test(`Hero: 역량 카드 묶음이 메뉴 아래 화면 중앙에 옴 (${w}×${h})`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/");
    await page.evaluate(() => {
      const el = document.getElementById("hero")!;
      window.scrollTo(0, el.offsetTop + (el.offsetHeight - innerHeight) * 0.7);
    });
    const cards = page.locator("#hero [data-card]");
    for (let i = 0; i < 3; i++) await expect(cards.nth(i)).toHaveAttribute("data-on", "true");
    await page.waitForTimeout(1200); // 0.9초 붙기 움직임이 끝날 때까지
    const r = await page.evaluate(() => {
      const bs = [...document.querySelectorAll("#hero [data-card]")].map((c) => c.getBoundingClientRect());
      const nav = document.querySelector("nav")!.getBoundingClientRect().bottom;
      const left = Math.min(...bs.map((b) => b.left)), right = Math.max(...bs.map((b) => b.right));
      const top = Math.min(...bs.map((b) => b.top)), bottom = Math.max(...bs.map((b) => b.bottom));
      return { dx: (left + right) / 2 - innerWidth / 2, dy: (top + bottom) / 2 - (nav + innerHeight) / 2, top, bottom, nav };
    });
    expect(Math.abs(r.dx), JSON.stringify(r)).toBeLessThanOrEqual(24);
    expect(Math.abs(r.dy), JSON.stringify(r)).toBeLessThanOrEqual(24);
    expect(r.top, "메뉴에 가리지 않음").toBeGreaterThanOrEqual(r.nav);
    expect(r.bottom, "화면 아래로 넘치지 않음").toBeLessThanOrEqual(h);
  });
}
