import{test,expect} from '@playwright/test'

import{HomePage} from '../pages/homePage'
test('scenario-1 testcases',async({page})=>
{
    const homePage=new HomePage(page);
await homePage.openApp();
await homePage.verifyElementVisibility();
await homePage.verifyProductsVisible();
})