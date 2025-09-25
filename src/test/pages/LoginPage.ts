import{Locator, Page} from "@playwright/test"
import { pageFixture } from "../../hooks/pageFixture"
export class LoginPage{
    readonly userNameTextBox: Locator
    readonly passwordTextBox: Locator
    readonly loginButton: Locator
    readonly page:Page
    constructor(page:Page){
        this.userNameTextBox=page.locator('[data-test="username"]');
        this.passwordTextBox=page.locator('[data-test="password"]');
        this.loginButton=page.locator('[data-test="login-button"]');
        this.page=page;

    }
    async openUrl() {
      await this.page.goto(process.env.BASEURL);
    }
    
    async login(username,password){
       await this.userNameTextBox.fill(username);
       await this.passwordTextBox.fill(password);
       await this.loginButton.click();
    }
}