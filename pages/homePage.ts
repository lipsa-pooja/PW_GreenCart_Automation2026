// Scenario 1: Verify homepage is loaded successfully

// Flow:
// Open GreenKart application.
// Verify the application logo/title is visible.
// Verify search box is visible.
// Verify product cards are displayed.

// Page Object: HomePage

import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  //methods
  async openApp() {
    await this.page.goto("/seleniumPractise/#/");
    //this.page.waitForTimeout(3000);
  }
  async verifyElementVisibility() {
    console.log("page title is = " + (await this.page.title()));
    await expect(this.page).toHaveTitle("GreenKart - veg and fruits kart");
    await expect(this.page.locator(".brand.greenLogo")).toBeVisible();
    await expect(this.page.locator("input[type='search']")).toBeVisible(); //verify searchBox
  }

  async verifyProductsVisible() {
    const products = this.page.locator(".product");
    await expect(products.first()).toBeVisible();

    const totalproduct = await products.count();
    console.log("total product = " + totalproduct);
  }

  //     Scenario 2: Search product and verify result

  // Example product: Brocolli

  // Flow:

  // Open application.
  // Search for Brocolli.
  // Verify only matching product is displayed.
  // Verify product name contains Brocolli.

  async searchProduct(expectedproduct: string) {
    // 1. Search product
    const searchBox = this.page.locator("input[type='search']");
    await searchBox.fill(expectedproduct);

    // 2. Get only visible products after search
    //const allproduct=this.page.locator('.product');
    const visibleproduct = this.page.locator(".product:visible"); //finds only the products visible on screen.

    // Verify only matching product is displayed.
    await expect(visibleproduct).toHaveCount(1);
    const firstproduct = await visibleproduct.first().innerText();
    console.log("entered product is: " + firstproduct);

    // Verify product name contains Brocolli.
    //await expect(visibleproduct).toContainText(expectedproduct);
    await expect(
      visibleproduct.first().locator("h4.product-name"),
    ).toContainText(expectedproduct);
  }
}
