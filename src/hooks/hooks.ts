import { Before,After, BeforeAll,AfterAll,Status } from "@cucumber/cucumber";
import{Browser,BrowserContext,chromium,Page} from "@playwright/test";
import { pageFixture } from "./pageFixture";
import { HomePage } from "../test/pages/HomePage";
import { ProductPage } from "../test/pages/ProductPage";
import { LoginPage } from "../test/pages/LoginPage";
import { CartPage } from "../test/pages/CartPage";
import { BasePage } from "../test/pages/BasePage";
import { Context } from "vm";
import { invokeBrowser } from "../helper/browser/browserManager";
import { getEnv } from "../helper/env/env";
import { CheckOutPage } from "../test/pages/CheckOutPage";
import * as allure from 'allure-js-commons'; 
import { createLogger } from "winston";
import { options } from "../helper/util/logger";
let page:Page;
let browser:Browser;
let context:BrowserContext;
BeforeAll(async function () {
             getEnv();
              browser=await invokeBrowser();
})

Before(async function({pickle}) {
   const scenarioName=pickle.name+pickle.id
            context=await browser.newContext();
            page=await context.newPage();
            pageFixture.page=page;
            pageFixture.homePage = new HomePage(page);
            pageFixture.productPage = new ProductPage(page);
            pageFixture.loginPage = new LoginPage(page);
            pageFixture.cartPage=new CartPage(page);
            pageFixture.basePage=new BasePage(page);
            pageFixture.checkOutPage=new CheckOutPage(page);
            page.goto(process.env.BASEURL);    
            pageFixture.logger=createLogger(options(scenarioName));
});
After(async function ({pickle,result}) {
 // if(result.status==Status.FAILED){
  const img=await pageFixture.page.screenshot({path:`./test-results/screenshots/${pickle.name}`,type:"png"})
  await this.attach(img,"image/png");
  await allure.attachment(
            'Screenshot',img,'image/png'          
        );
    //  await pageFixture.page.close();
 //  await context.close();
    })
    AfterAll(async function () {
 //  await browser.close();
 pageFixture.logger.close();
    })