import { test, expect } from "@playwright/test";

test("selectors demo", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  //using any object property as selector
  await page.click("id=user-name");
  await page.locator("id=user-name").fill("standard_user");
  await page.locator("[id=user-name]").fill("edison");

  //using css selector
  //#login-button
  await page.locator("#login-button").click();
  await page.pause();

  //using xpath selector
  //input[@name="password"]
  await page.locator("xpath=//input[@name='password']").fill("secret_sauce");
  await page.locator('//input[@name="password"]').fill("secret_sauce");

  //using text
  await page.locator("text=LOGIN ").click();
  await page.locator('input:has-text("LOGIN")').click();
});
