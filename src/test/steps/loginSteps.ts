import {Given,When,Then} from "@cucumber/cucumber"
import {expect} from "@playwright/test"
import { pageFixture } from "../../hooks/pageFixture";

        Given('I log in with {string} and {string}', async function (username,password) {
               await pageFixture.loginPage.login(username,password);
         });


         When('the page title should be {string}', async function (title) {
         await expect(pageFixture.page).toHaveTitle(title);
         });


 
