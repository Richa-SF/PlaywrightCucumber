import {Given,When,Then} from "@cucumber/cucumber"
import { pageFixture } from "../../hooks/pageFixture";
import {expect} from "@playwright/test"

 Then('I click on add to cart', async function () {
            await pageFixture.basePage.clickOnAddToCart()
            pageFixture.logger.info("Clicked on add to cart")

         });
 Then('I click on shopping Cart Link', async function () {
            await pageFixture.basePage.clickCart()
            pageFixture.logger.info("clicked on cart")

         });

 Then('Verify number on cart button {string}', async function (no) {
            const number=await pageFixture.basePage.cartButtonText();
                        pageFixture.logger.info("verified cart button text")

            expect(number).toBe(no);
         });
 Then('I click on remove', async function () {
            await pageFixture.basePage.clickRemove()
          pageFixture.logger.info("clicked on remove button")

         });
