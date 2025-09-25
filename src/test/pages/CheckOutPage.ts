import { Locator, Page } from "@playwright/test"
export class CheckOutPage {
  readonly firstName: Locator
  readonly LastName: Locator
  readonly pin: Locator
  readonly page: Page
  readonly paymentInfo:Locator
  readonly continue:Locator

  constructor(page:Page) {
    this.firstName = page.locator('[data-test="firstName"]');
    this.page = page;
    this.LastName=page.locator('[data-test="lastName"]');
    this.pin=page.locator('[data-test="postalCode"]');
    this.continue=page.locator('[data-test="continue"]')
    this.paymentInfo=page.locator('[data-test="payment-info-label"]')
  }
  async fillDetais(firstName,lastName,Pin){
   await this.firstName.fill(firstName);
   await this.LastName.fill(lastName);
   await this.pin.fill(Pin);
   await this.continue.click();
  }
  async paymentMethod(){
    return await this.paymentInfo;
  }
}