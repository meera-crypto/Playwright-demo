import { test, expect, type BrowserContext, type Page } from "@playwright/test";

let context: BrowserContext;
let page: Page;
test.beforeAll(async ({ browser }) => {
  context = await browser.newContext();
  await context.tracing.start({ snapshots: true, screenshots: true });
  page = await context.newPage();
});

test.afterAll(async () => {
  await context.tracing.stop({ path: "test2_trace.zip" });
  await context.close(); //stopping the trace
});

test("has title", async ({}) => {
  // await context.tracing.start({ snapshots: true, screenshots: true }); //setting the trace
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  // await context.tracing.stop({ path: "test1_trace.zip" }); //stopping the trace
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});

test("has title again", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});
