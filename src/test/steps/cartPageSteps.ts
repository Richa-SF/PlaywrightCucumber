 import {Given,When,Then} from "@cucumber/cucumber"
import {expect} from "@playwright/test"
import { pageFixture } from "../../hooks/pageFixture";
          
 Then('I read quantity', async function () {
        expect(await pageFixture.cartPage.countItemQty()).toBe('1');
 });

  Then('I click on checkout', async function () {
        pageFixture.cartPage.clickCheckout();

 });
  Then('I read product description on cart page', async function () {
        pageFixture.cartPage.productNameText();
        expect(await pageFixture.cartPage.productNameText()).toContain('Test.allTheThings');

 });