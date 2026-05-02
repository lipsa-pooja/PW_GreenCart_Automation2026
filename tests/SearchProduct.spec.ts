import { test, expect } from "@playwright/test";

import { HomePage } from "../pages/homePage";
test("scenario-2 testcases", async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.openApp();
  await homePage.searchProduct("Brocolli");
});
