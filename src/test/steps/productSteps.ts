 import {Given,When,Then} from "@cucumber/cucumber"
import { pageFixture } from "../../hooks/pageFixture";
import {expect} from "@playwright/test"

 When('I add the last item to the cart', async function () {
     const items=await pageFixture.homePage.productList();
     console.log(items);
     //  await pageFixture.homePage.products.last().click();
     await pageFixture.homePage.selectLastProduct();
             });

         Then('I read product description', async function () {
         await pageFixture.productPage.readProductDesc();
         });
 
   Then('I click back to Product', async function () {
         await pageFixture.productPage.clickBackToPoruct();
         });
   
  
     