import { test, expect } from "@playwright/test"; //import only required modules
import { f1, f2 } from "./demo/hello"; //importing only the required functions

test("print f1", () => {
  console.log(f1());
});

test("My first test", async ({ page }) => {
  await page.goto("https://www.google.com");
  await expect(page).toHaveTitle("Google");
}); //creating a test case - browser
