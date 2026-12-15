import { test, expect } from "@playwright/test";
async function shot(
  page: import("@playwright/test").Page,
  id: string,
  fraction: number,
) {
  await page.evaluate(
    ({ id, fraction }) => {
      const el = document.getElementById(id)!;
      window.scrollTo(
        0,
        el.offsetTop + (el.offsetHeight - innerHeight) * fraction,
      );
    },
    { id, fraction },
  );
}
test("scroll drives window zoom, laptop reveal and project windows in both directions", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/inside");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "There was",
  );
  await expect(page.getByRole("button", { name: "Next page" })).toHaveCount(0);
  const exterior = page.locator("#window .mc-scene-layer").first();
  const initial = await exterior.evaluate(
    (el) => getComputedStyle(el).transform,
  );
  await shot(page, "window", 0.44);
  await expect
    .poll(() => exterior.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe(initial);
  await shot(page, "window", 0.95);
  await expect
    .poll(() =>
      page
        .locator(".mc-caption-position")
        .evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBeGreaterThan(0.98);
  await expect(page.locator(".mc-caption-position")).toContainText(
    "In class 5",
  );
  await shot(page, "spark", 0.55);
  await expect
    .poll(() =>
      page
        .locator(".mc-terminal-window")
        .evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBeGreaterThan(0.98);
  await shot(page, "build", 0.2);
  await expect(
    page.getByRole("link", { name: "Visit Auctionmandu" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Visit Auctionmandu" }),
  ).toHaveAttribute("href", "https://auctionmandu.com/");
  await shot(page, "build", 0.74);
  await expect(
    page.getByRole("link", { name: "Visit Amarnepal" }),
  ).toBeVisible();
  await shot(page, "build", 0.2);
  await expect(
    page.getByRole("link", { name: "Visit Auctionmandu" }),
  ).toBeVisible();
  await shot(page, "horizon", 0.9);
  await expect(
    page.getByRole("link", { name: "Let’s build what’s next" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  expect(errors).toEqual([]);
});
test("normal wheel scrolling works", async ({ page }) => {
  await page.goto("/inside");
  await page.mouse.move(200, 300);
  await page.mouse.wheel(0, 650);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(200);
  await expect(page.getByRole("link", { name: /comic/i })).toHaveCount(0);
});
test("reduced-motion preference keeps the single story with no toggle", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/inside");
  await expect(page.locator(".mc-shot")).toHaveCount(6);
  await expect(page.locator(".mc-still-story")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /motion/i })).toHaveCount(0);
  await page.getByRole("link", { name: "Exit ↗", exact: true }).click();
  await expect(page).toHaveURL("/");
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});
