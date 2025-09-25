import { Locator, Page } from "@playwright/test"
export class BasePage {
  readonly cartButton: Locator
  readonly page: Page
  readonly addTocart:Locator
  readonly cartButtonNo:Locator
  readonly removeButton:Locator
  constructor(page:Page) {
     this.cartButton = page.locator('[data-test="shopping-cart-link"]');
     this.addTocart=page.locator('[data-test="add-to-cart"]')
     this.removeButton=page.locator('[data-test="remove"]')
     this.cartButtonNo=page.locator('//span[@class="shopping_cart_badge"]')
  }

  async clickCart() {
    await this.cartButton.click();
  }
    async clickRemove() {
    await this.removeButton.click();
  }
      async clickOnAddToCart(){
        await this.addTocart.click();
    }
    async cartButtonText():Promise<string>{
      const number=await this.cartButtonNo.textContent();
      return number;
    }
}