import { Page } from "@playwright/test";
import { HomePage } from "../test/pages/HomePage";
import { ProductPage } from "../test/pages/ProductPage";
import { LoginPage } from "../test/pages/LoginPage";
import { CartPage } from "../test/pages/CartPage";
import { BasePage } from "../test/pages/BasePage";
import { CheckOutPage } from "../test/pages/CheckOutPage";
import {Logger} from "winston"

export const pageFixture={
    page:undefined as Page,
    homePage: undefined as HomePage,
    productPage: undefined as ProductPage,
    loginPage:undefined as LoginPage,
    cartPage:undefined as CartPage,
    basePage:undefined as BasePage,
    checkOutPage:undefined as CheckOutPage,
    logger:undefined as Logger
}