import { test, expect } from "@playwright/test";

test("레이아웃: 제목, 메뉴, 건너뛰기 링크", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("김은빈 · 프로덕트 디자이너");
  const nav = page.getByRole("navigation", { name: "주요 메뉴" });
  await expect(nav.getByRole("link", { name: "kebin's digging note" })).toHaveAttribute("href", "/");
  await expect(nav.getByRole("link", { name: "프로젝트" })).toHaveAttribute("href", "/#projects");
  await expect(nav.getByRole("link", { name: "소개" })).toHaveAttribute("href", "/#about");
  await expect(nav.getByRole("link", { name: "연락" })).toHaveAttribute("href", "/#contact");
  await expect(page.getByRole("link", { name: "본문으로 건너뛰기" })).toHaveAttribute("href", "#main");
});
