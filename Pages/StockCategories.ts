
import { expect, Locator, Page } from "@playwright/test";

export class StockCategories {

    page: Page
  readonly stockitemLink: Locator
  readonly addLink: Locator
  readonly categoryDropdown: Locator
  readonly supplierDropdown: Locator
  readonly stockNameInput: Locator
  readonly unitOfMeasurementDrop: Locator
  readonly purchasingPriceInputclear: Locator
  readonly purchasingPriceInput: Locator
  readonly sellingPriceInputclear: Locator
  readonly sellingPriceInput: Locator
  readonly notesInput: Locator
  readonly addButton: Locator
  readonly okExclamationButton: Locator
  readonly okButton: Locator

    constructor(page: Page) {

        this.page = page;

        this.stockitemLink = page.locator('a[href="a_stock_itemslist.php?cmd=resetall"]').last()

        this.addLink = page.locator('[data-phrase="AddLink"]').first()

        this.categoryDropdown = page.locator('#x_Category')

        this.supplierDropdown = page.locator('#x_Supplier_Number')

        this.stockNameInput = page.locator('#x_Stock_Name')

        this. unitOfMeasurementDrop = page.locator('#x_Unit_Of_Measurement')

        this.purchasingPriceInputclear=page.locator('#x_Purchasing_Price')

        this.purchasingPriceInput = page.locator('#x_Purchasing_Price')

        this.sellingPriceInputclear=page.locator('#x_Selling_Price')

        this.sellingPriceInput=page.locator('#x_Selling_Price')

        this.notesInput=page.locator('#x_Notes')

        this.addButton=page.locator('#btnAction')

        this.okExclamationButton=page.getByRole('button',{name:'OK!'})

        this.okButton=page.getByRole('button',{name:'OK'})
    }

   public async clickStockItems(catDropdown:string,supdrpdown:string,stnameinput:string,mdropdown:string,pprice:string,sprice:string,note:string) {
        await  this.stockitemLink.click()
        await this.addLink.click()
        await this.categoryDropdown.selectOption(catDropdown)
        await  this.supplierDropdown.selectOption(supdrpdown)
        await  this.stockNameInput.fill(stnameinput)
        await this.unitOfMeasurementDrop.selectOption(mdropdown)
        await this.purchasingPriceInputclear.clear()
        await this.purchasingPriceInput.fill(pprice)
         await this.sellingPriceInputclear.clear()
        await  this.sellingPriceInput.fill(sprice)
        await  this.notesInput.fill(note)

    }

   
   
}










