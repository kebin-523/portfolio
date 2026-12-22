import { test, expect } from "@playwright/test";

test("소개: About 문단, 도구 4개, AI 단계 4개", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator("#about");
  await expect(sec.getByRole("heading", { level: 2 }).first()).toHaveText("소개. 기준을 만들고 끝까지 지킵니다");
  await expect(sec.getByText("흩어진 정보를 사용자의 다음 행동 하나로 정리하는 일을 좋아합니다.", { exact: false })).toHaveCount(1);
  const tools = sec.locator("[data-tools] li");
  await expect(tools).toHaveText(["Claude Code", "Claude Design", "Vercel", "Figma"]);
  const steps = sec.locator("[data-ai] li");
  await expect(steps).toHaveCount(4);
  await expect(steps.nth(0)).toContainText("화면 설계");
  await expect(steps.nth(0)).toContainText("Figma로 최종 화면 시안을 정리합니다.");
  const right = await sec.locator("[data-ai]").innerText();
  expect(right).not.toMatch(/마중|콕콕/);
});

test("연락: 이메일과 GitHub", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator("#contact");
  await expect(sec.getByRole("heading", { level: 2 }).first()).toHaveText("연락. 다음 이야기를 기다립니다");
  await expect(sec.getByRole("link", { name: "kev00@naver.com" })).toHaveAttribute("href", "mailto:kev00@naver.com");
  const gh = sec.getByRole("link", { name: "github.com/kebin-523" });
  await expect(gh).toHaveAttribute("href", "https://github.com/kebin-523");
  await expect(gh).toHaveAttribute("target", "_blank");
});

test("상세: 여섯 단계 제목과 메뉴 복귀 링크", async ({ page }) => {
  await page.goto("/projects/majung");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("마중");
  await expect(page.locator("main h2")).toHaveText(["문제", "근거", "가설", "결정과 이유", "결과", "회고와 다음 단계"]);
  await page.getByRole("navigation", { name: "주요 메뉴" }).getByRole("link", { name: "프로젝트" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
});

test("상세: 없는 프로젝트는 404", async ({ page }) => {
  const res = await page.goto("/projects/foo");
  expect(res?.status()).toBe(404);
});
