import { Locator, Page } from "@playwright/test"
export class HomePage {
  readonly addToCartForFirstLinkButton: Locator
  readonly addToCartButton: Locator
  readonly products: Locator
  readonly page: Page

  constructor(page:Page) {
    this.addToCartForFirstLinkButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.page = page;
    this.products=page.locator("//div[contains(@class,'inventory_item_name')]");
  }

  async addToCartFirst() {
    await this.addToCartForFirstLinkButton.click();
  }

async productList(): Promise<string[]>{
  return await this.products.allTextContents();
}

async selectLastProduct(){
   await this.products.last().click();
  
}
}