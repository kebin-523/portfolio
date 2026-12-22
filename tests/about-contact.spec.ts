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
  const mail = sec.getByRole("link", { name: "이메일 · kev00@naver.com" });
  await expect(mail).toHaveAttribute("href", "mailto:kev00@naver.com");
  const gh = sec.getByRole("link", { name: "GitHub · kebin-523" });
  await expect(gh).toHaveAttribute("href", "https://github.com/kebin-523");
  await expect(gh).toHaveAttribute("target", "_blank");

  // 버튼 모양: 높이 48px 이상, 이메일은 화이트 면 + 블랙 글자, GitHub는 블랙 면 + 화이트 글자 + 테두리
  const style = (l: typeof mail) => l.evaluate((el) => {
    const s = getComputedStyle(el);
    return { h: el.getBoundingClientRect().height, bg: s.backgroundColor, color: s.color, border: s.borderTopWidth };
  });
  const m = await style(mail), g = await style(gh);
  expect(m.h).toBeGreaterThanOrEqual(48);
  expect(g.h).toBeGreaterThanOrEqual(48);
  expect(m).toMatchObject({ bg: "rgb(245, 245, 245)", color: "rgb(17, 17, 17)" });
  expect(g).toMatchObject({ bg: "rgb(17, 17, 17)", color: "rgb(245, 245, 245)", border: "1px" });
});

test("상세(케이스 내용이 아직 없는 콕콕): 여섯 단계 제목 뼈대와 메뉴 복귀 링크", async ({ page }) => {
  await page.goto("/projects/kokkok");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("콕콕");
  await expect(page.locator("main h2")).toHaveText(["문제", "근거", "가설", "결정과 이유", "결과", "회고와 다음 단계"]);
  await page.getByRole("navigation", { name: "주요 메뉴" }).getByRole("link", { name: "프로젝트" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
});

test("상세: 없는 프로젝트는 404", async ({ page }) => {
  const res = await page.goto("/projects/foo");
  expect(res?.status()).toBe(404);
});
