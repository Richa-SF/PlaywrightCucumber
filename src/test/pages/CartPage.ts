import { Locator,Page } from "@playwright/test";
export class CartPage{
readonly page:Page;
readonly itemqty:Locator
readonly productName:Locator
readonly checkOutbtn:Locator


    constructor(page:Page){
        this.page=page;
        this.itemqty=page.locator("//div[@class='cart_quantity']");
        this.productName=page.locator("//div[@class='inventory_item_name']");
         this.checkOutbtn=page.locator("//button[@data-test='checkout']");
    }
    
 async init() {
        await this.page.waitForLoadState('domcontentloaded');
        // You can use 'load' or 'networkidle' as well, depending on your needs
    }
    async clickCheckout(){
       await this.checkOutbtn.click();
    }

    async countItemQty():Promise<string>{
        const qty=await this.itemqty.textContent();
        console.log(qty);
        return qty;
    }

    async productNameText():Promise<string>{
       const pname=await this.productName.textContent();
       return pname;
    }
}