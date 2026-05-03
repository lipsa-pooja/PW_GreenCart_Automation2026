import{test} from '@playwright/test';
import{ProductPage} from '../pages/productPage';
import product from '../test-data/single-product.json'

let productPage:ProductPage;

test.beforeEach(async({page})=>
{
 productPage=new ProductPage(page);
await productPage.openApp();
});



// Scenario 1: Verify homepage is loaded successfully
// 	1	Open GreenKart application.
// 	2	Verify the application logo/title is visible.
// 	3	Verify search box is visible.
// 	4	Verify product cards are displayed.

test('Scenario-1 testcases',async({page})=>
{

await productPage.verifyLogo();
await productPage.verifyTitle();
await productPage.isSearchBoxVisible();
await productPage.verifyProductcardsDisplay();


});


// Scenario 2: Search product and verify result
// 	1	Open application.
// 	2	Search for Brocolli.
// 	3	Verify only matching product is displayed.
// 	4	Verify product name contains Brocolli.

test('Scenario-2 testcases',async({page})=>
{
await productPage.searchProduct(product.singleProduct.productName);
await productPage.verifySearchedProduct(product.singleProduct.productName);
});


// Scenario 3: Add single product to cart
// 	1	Search/select Brocolli.
// 	2	Click ADD TO CART.
// 	3	Verify button text changes to ADDED.
// 	4	Verify cart item count becomes 1.

test('Scenario-3 testcases',async({page})=>
{
await productPage.addToCartSingleProduct(product.singleProduct.productName)

});