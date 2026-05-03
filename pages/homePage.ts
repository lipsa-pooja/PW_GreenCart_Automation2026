// Page Object: HomePage

import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  private page: Page;
  private searchBox: Locator;
  private appLogo: Locator;
  private total_products: Locator;
  private visibleproduct: Locator;
  private addtocartBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = this.page.locator("input[type='search']");
    this.appLogo = this.page.locator(".brand.greenLogo");
    this.total_products = this.page.locator(".product");
    this.visibleproduct = this.page.locator(".product:visible");
    this.addtocartBtn = this.page.getByText("ADD TO CART");
  }

  //methods
  async openApp() {
    await this.page.goto("/seleniumPractise/#/");
  }

  //     Scenario 1: Verify homepage is loaded successfully
  // Open GreenKart application.
  // Verify the application logo/title is visible.
  // Verify search box is visible.
  // Verify product cards are displayed.

  async verifyElementVisibility() {
    console.log("page title is = " + (await this.page.title()));
    await expect(this.page).toHaveTitle("GreenKart - veg and fruits kart");
    await expect(this.appLogo).toBeVisible();
    await expect(this.searchBox).toBeVisible(); //verify searchBox
  }

  async verifyProductsVisible() {
    await expect(this.total_products.first()).toBeVisible();
    const product_count = await this.total_products.count();
    console.log("total product count is: = " + product_count);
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
    await this.searchBox.fill(expectedproduct);

    // 2. Get only visible products after search
    // Verify only matching product is displayed.
    await expect(this.visibleproduct).toHaveCount(1);
    const firstproduct = await this.visibleproduct.first().innerText();
    console.log("entered product is: " + firstproduct);

    // 3.Verify product name contains Brocolli.
    await expect(
      this.visibleproduct.first().locator("h4.product-name"),
    ).toContainText(expectedproduct);
  }

  // Scenario 3: Add single product to cart
  // 	1	Search/select Brocolli.
  // 	2	Click ADD TO CART.
  // 	3	Verify button text changes to ADDED.
  // 	4	Verify cart item count becomes 1.

  async addToCartSingleProduct(searchedproduct: string) {
    await this.searchBox.fill(searchedproduct);
    await expect(this.visibleproduct).toBeVisible();
    await this.addtocartBtn.click();
    console.log("searched product is :" + searchedproduct);
  }

  // Scenario 4: Add multiple products to cart
  // Example products:

  // Brocolli
  // Cauliflower
  // Cucumber

  // Flow:
  // 	1	Loop through product list from test data.
  // 	2	Search/match each product.
  // 	3	Add each product to cart.
  // 	4	Verify cart count equals number of added products.

  //const products={product1,product2,product3};
  async addToCartMultipleProduct(expectedproduct: string[]) {
    for (const productName of expectedproduct) { //extract each product from list of product

      await this.searchBox.clear();  //clearch the searchbox
      await this.searchBox.fill(productName); //entered each product in to the search box

        await expect(this.visibleproduct).toHaveCount(1); // Verify only one product is visible
const productcard= this.visibleproduct.first(); //Store the visible product card


await expect(productcard.locator('h4.product-name')).toContainText(productName); // Verify visible product name is matching


          // Click ADD TO CART only inside this product card
    await productcard.getByRole("button", { name: "ADD TO CART" }).click();
    //await expect(this.addtocartBtn).toHaveText(/added/i); this.addtocartBtn is global:


    //verify inside the same product card:
    await expect(productcard.getByRole("button")).toHaveText(/ADDED/i);
    }
  }
}
