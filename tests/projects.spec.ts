import { test, expect } from "@playwright/test";

test("프로젝트: 제목, 카드 순서, 링크, 성과", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator("#projects");
  await expect(sec.getByRole("heading", { level: 2 }).first()).toHaveText("프로젝트. 흩어진 정보를 다음 행동 하나로");
  const titles = sec.locator("[data-project] h3");
  await expect(titles).toHaveText(["콕콕", "마중", "Coming soon"]);

  const kok = sec.locator('[data-project="kokkok"]');
  await expect(kok.getByRole("link", { name: "케이스 스터디 보기" }).first()).toHaveAttribute("href", "/projects/kokkok");
  await expect(kok.getByText("2개 → 1개")).toBeVisible();
  await expect(kok.getByText("약속을 정할 때 쓰는 서비스: 단톡방 + 지도앱 → 링크 하나")).toHaveCount(1);
  await expect(kok.getByText("정한 약속이 당일 코스로 자동으로 이어지게 했습니다.")).toHaveCount(1);

  const maj = sec.locator('[data-project="majung"]');
  await expect(maj.getByRole("link", { name: "케이스 스터디 보기" }).first()).toHaveAttribute("href", "/projects/majung");
  await expect(maj.getByText("79초 → 42초")).toHaveCount(1);
  await expect(maj.getByText("항공편 검색부터 출발 시각 확인까지 걸린 시간(기존 방식 → 마중) · 과업 성공률 100%(11명)")).toHaveCount(1);

  const soon = sec.locator('[data-project="soon"]');
  await expect(soon.getByText("다음 프로젝트를 준비하고 있습니다.")).toHaveCount(1);
  await expect(soon.getByRole("link")).toHaveCount(0);
});

test("프로젝트: 카드마다 대표 이미지 한 장이 로드됨", async ({ page }) => {
  await page.goto("/");
  for (const slug of ["kokkok", "majung"]) {
    const img = page.locator(`#projects [data-project="${slug}"] img`);
    await expect(img).toHaveCount(1);
    await expect(img).toHaveAttribute("src", new RegExp(`projects%2F${slug}%2Fcover\\.png`));
  }
  const imgs = page.locator("#projects [data-project] img");
  await expect(imgs).toHaveCount(2);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test("프로젝트: '케이스 스터디 보기' 커서가 마우스 끝을 8px 안쪽에 두고 따라다님", async ({ page }) => {
  await page.goto("/");
  for (const extra of [40, 300]) {
    await page.evaluate((e) => scrollTo(0, document.getElementById("projects")!.offsetTop + e), extra);
    await page.waitForTimeout(300);
    await page.mouse.move(400, 500);
    await page.mouse.move(420, 520, { steps: 5 });
    const cur = page.locator("[data-case-cursor]");
    await expect.poll(async () => {
      const b = (await cur.boundingBox())!;
      return Math.round(Math.hypot(b.x - 412, b.y - 512));
    }, { timeout: 3000 }).toBeLessThanOrEqual(2);
  }
});
