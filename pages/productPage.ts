import { Page, Locator, expect } from "@playwright/test";

export class ProductPage {
  //class variables
  private page: Page;
  private logo: Locator;
  private searchBox: Locator;
  //private productcards:Locator;
  private visibleproductcard: Locator;
  private addtocartBtn: Locator;
  private productName: Locator;
  private cartcount: Locator;

  // constructor receives browser page from test file
  constructor(page: Page) {
    // store browser page into class variable
    this.page = page;
    this.logo = this.page.locator(".brand.greenLogo");
    this.searchBox = this.page.locator("input[type='search']");
    // this.productcards=this.page.locator('.product');
    this.visibleproductcard = this.page.locator(".product:visible");
    this.addtocartBtn = this.page.getByRole("button", { name: "ADD TO CART" });
    this.productName = this.visibleproductcard.locator("h4.product-name");
    this.cartcount = this.page.locator(".cart-count");
  }

  //methods
  async openApp() {
    await this.page.goto("/seleniumPractise/#/");
  }

  async verifyLogo() {
    await expect(this.logo).toBeVisible();
  }
  async verifyTitle() {
    await expect(this.page).toHaveTitle("GreenKart - veg and fruits kart");
  }
  async isSearchBoxVisible() {
    await expect(this.searchBox).toBeVisible();
  }
  async verifyProductcardsDisplay() {
    const count = await this.visibleproductcard.count();
    console.log("total visible productcard available on the page : " + count);

    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(this.visibleproductcard.nth(i)).toBeVisible();
      //await expect(productcard.first()).toBeVisible();
    }
  }
  async searchProduct(searchedproduct: string) {
    await this.searchBox.fill(searchedproduct); //brocolli
  }

  async verifySearchedProduct(enteredproduct: string) {
    //Verify only matching product is displayed.
    //1.After search, visible product card count should be 1.
    //2.Displayed product name should contain searched text

    // Verify only one matching visible product is displayed
    await expect(this.visibleproductcard).toHaveCount(1);

    //Verify visible product name contains searched text
    await expect(
      this.visibleproductcard.locator("h4.product-name"),
    ).toContainText(enteredproduct);
  }

  async addToCartSingleProduct(singleproduct: string) {
    await this.searchBox.fill(singleproduct);
    await expect(this.visibleproductcard).toHaveCount(1);

    // Verify visible product name contains searched product
    await expect(this.productName).toContainText(singleproduct);
    await this.visibleproductcard.getByRole("button", { name: "ADD TO CART" }) .click();

    //await expect(this.visibleproductcard.getByText(/added/i)).toBeVisible();
    await expect(this.visibleproductcard.getByRole("button")).toHaveText(/added/i);
    await expect(this.cartcount).toHaveText("1");
  }
}
