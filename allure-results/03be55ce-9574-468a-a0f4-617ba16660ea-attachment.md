# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Adminlogin.spec.ts >> Admin Flow >> Search and Delete Supplier
- Location: tests\Adminlogin.spec.ts:26:3

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('link', { name: 'Suppliers' })

```

# Test source

```ts
  1  | import { Page,Locator,expect } from '@playwright/test'
  2  | 
  3  | export class SuppliersPage {
  4  |   page: Page
  5  |   readonly suppliersLink: Locator
  6  |   readonly addNewSupplier: Locator
  7  |   supplierNameInput: Locator
  8  |   addressInput: Locator
  9  |   cityInput: Locator
  10 |   countryInput: Locator
  11 |   contactPersonInput: Locator
  12 |   phoneNumberInput: Locator
  13 |   mobileNumberInput: Locator
  14 |   emailInput: Locator
  15 |   notesInput: Locator
  16 |   addButton: Locator
  17 |   okButton: Locator
  18 |   searchButton: Locator
  19 |   searchInput: Locator
  20 |   clickonserchButton: Locator
  21 |   deleteselecteditem: Locator
  22 |   clickonactionButton: Locator
  23 |   clickonDeleteButton: Locator
  24 |   clickonOKButton: Locator
  25 | 
  26 |   constructor(page: Page) {
  27 |     this.page = page;
  28 |     this.suppliersLink = page.getByRole('link', { name: 'Suppliers' })
  29 |     this.addNewSupplier = page.locator('div[class="panel-heading ewGridUpperPanel"] span[class="glyphicon glyphicon-plus ewIcon"]');
  30 |     this.supplierNameInput = page.getByRole('textbox', { name: "Supplier Name" })
  31 |     this.addressInput = page.getByRole('textbox', { name: "Address" })
  32 |     this.cityInput = page.getByRole('textbox', { name: "City" })
  33 |     this.countryInput = page.getByRole('textbox', { name: "Country" })
  34 |     this.contactPersonInput = page.getByRole('textbox', { name: "Contact Person" })
  35 |     this.phoneNumberInput = page.getByRole('textbox', { name: "Phone Number" })
  36 |     this.emailInput = page.getByRole('textbox', { name: "Email" })
  37 |     this.mobileNumberInput = page.getByRole('textbox', { name: "Mobile Number" })
  38 |     this.notesInput = page.getByRole('textbox', { name: "Notes" })
  39 |     this.addButton = page.getByRole('button', { name: "Add" })
  40 |     this.okButton = page.getByRole('button', { name: "OK!" })
  41 |     this.suppliersLink = page.getByRole('link', { name: 'Suppliers' })
  42 |     this.searchButton = page.locator('span[class="glyphicon glyphicon-search ewIcon"]')
  43 |     this.searchInput = page.getByRole('textbox', { name: "Search" })
  44 |     this.clickonserchButton = page.getByRole('button', { name: "Search" })
  45 |     this.deleteselecteditem = page.locator('input[type="checkbox"]').nth(0)
  46 |     this.clickonactionButton = page.locator('button[class="dropdown-toggle btn btn-default btn-sm btn-sm"]').first()
  47 |     this.clickonDeleteButton = page.getByRole('button', { name: "Delete" })
  48 |     this.clickonOKButton = page.getByRole('button', { name: "OK" }) 
  49 |   }
  50 | public async addNewSupp(supplierName: string, address: string, city: string, country: string, contactPerson: string, phoneNumber: string, mobileNumber: string, email: string, notes: string) {
  51 |     await this.suppliersLink.click()
  52 |     await this.page.waitForTimeout(3000)
  53 |     await this.addNewSupplier.click()
  54 |     await this.supplierNameInput.fill(supplierName)
  55 |     await this.addressInput.fill(address)
  56 |     await this.cityInput.fill(city)
  57 |     await this.countryInput.fill(country)
  58 |     await this.contactPersonInput.fill(contactPerson)
  59 |     await this.phoneNumberInput.fill(phoneNumber)
  60 |     await this.mobileNumberInput.fill(mobileNumber)
  61 |     await this.emailInput.fill(email)
  62 |     await this.notesInput.fill(notes)
  63 |     await this.addButton.click()
  64 |     await this.page.waitForTimeout(3000)
  65 |     await this.okButton.click()
  66 |   }
  67 |   public async searchSupplier(supplierId: string) {
> 68 |     await this.suppliersLink.click()
     |                              ^ Error: locator.click: Target page, context or browser has been closed
  69 |     await this.searchButton.click()
  70 |     await this.searchInput.fill(supplierId)
  71 |     await this.page.waitForTimeout(3000)
  72 |     await this.clickonserchButton.click()
  73 |     await this.page.waitForTimeout(3000)
  74 |     await this.deleteselecteditem.check()
  75 |     await expect(this.page.locator('input[type="checkbox"]').nth(1)).toBeChecked()
  76 |     await this.page.waitForTimeout(3000)
  77 |     await this.clickonactionButton.click()
  78 |     await this.page.waitForLoadState('load')
  79 |     await this.clickonDeleteButton.click()
  80 |   await this.clickonDeleteButton.waitFor()
  81 |     await this.clickonOKButton.click()
  82 |   }
  83 |  
  84 | 
  85 | }
```