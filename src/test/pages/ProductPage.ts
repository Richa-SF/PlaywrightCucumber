import {Locator,Page} from "@playwright/test"
import { pageFixture } from "../../hooks/pageFixture"

export class ProductPage{
    readonly addTocart:Locator
    readonly productDesc:Locator
    readonly shoppingCart:Locator
    readonly backToProduct:Locator
    constructor(page:Page){
     this.productDesc=page.locator('[data-test="inventory-item-desc"]');
     this.backToProduct=page.locator('[data-test="back-to-products"]');
    }
    
    async readProductDesc():Promise<string[]>{
        const text=this.productDesc.allInnerTexts();
        return text;       
    }

    async clickBackToPoruct(){
        await this.backToProduct.click();
    }
    



}