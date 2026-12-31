import { test, expect } from "@playwright/test";

test("Demo login test 1", async ({ page }) => {
  await page.goto("https://demo.applitools.com/");
  //await page.pause();
  await page.locator("input[placeholder='Enter your username']").fill("demo");
  await page.locator("input[placeholder='Enter your password']").fill("demo");
  await page.locator("text=Sign in").click();
});

test("Login demo test 2", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("https://opensource-demo.orangehrmlive.com/");
  //await page.pause();
  await page.locator('[placeholder="Username"]').fill("Admin");
  await page.locator('[placeholder="Password"]').fill("admin123");
  await page.locator('button:has-text("Login")').click();
  await page.locator('p:has-text("Shailashri K")').click();
  await page.locator("text=Logout").click();
  await page.close();
});

test("Login demo test 3", async ({ page }) => {
  await page.goto("https://admin-demo.nopcommerce.com/login");
  await page.locator('input[name="Email"]').click();
  await page.locator('input[name="Email"]').press("Control+a");
  await page.locator('input[name="Email"]').fill("admin@yourstore.com");
  await page.locator('input[name="Password"]').click();
  await page.locator('input[name="Password"]').press("Control+a");
  await page.locator('input[name="Password"]').fill("admin");
  await page.locator("text=Log in").click();
  await page.locator("#nopSideBarPusher i").click();
  await page.locator("text=Logout").click();
  await page.waitForURL("**/login**");
  await page.close();
});
