import {Given,When,Then} from "@cucumber/cucumber"
import {expect} from "@playwright/test"
import { pageFixture } from "../../hooks/pageFixture";
        When('I add the first item to the cart', async function () {

        await pageFixture.homePage.addToCartFirst();
      //   await pageFixture.basePage.clickOnAddToCart();
        });

        Then('the {string} should be in the cart', async function (product) {
          await expect(pageFixture.page.locator('[data-test="item-4-title-link"]')).toHaveText(product);
         });

          Then('I click on the last item to the cart', async function () {
            await pageFixture.homePage.selectLastProduct();
         });
         
