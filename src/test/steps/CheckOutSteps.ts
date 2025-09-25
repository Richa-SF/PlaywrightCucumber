import {Given,When,Then} from "@cucumber/cucumber"
import { pageFixture } from "../../hooks/pageFixture";
import {expect} from "@playwright/test"
import * as data from "../../helper/util/test-data/checkOutInfo.json"
  Then('I enter checkout details and click Continue', async function () {
        pageFixture.checkOutPage.fillDetais(data.firstName,data.lastName,data.Pin);

 });
  Then('payment info is visible', async function () {
        expect(pageFixture.checkOutPage.paymentInfo).toBeVisible();

 });