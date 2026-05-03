import { test } from "@playwright/test";
import { HomePage } from "../pages/homePage";
import product from "../test-data/single-product.json";
import productsdata from "../test-data/multiple-product.json";



test("Searched product testcases", async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.openApp();
  //await homePage.searchProduct(product.singleProduct.productName);
  //await homePage.addToCartSingleProduct(product.singleProduct.productName);


  //const productnames=["brocolli","cauliflower","cucumber"]
// const productnames = productsdata.products.map(
//   (item) => item.productName
// );
  await homePage.addToCartMultipleProduct(productsdata.products );
});


