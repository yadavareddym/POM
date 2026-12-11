# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Adminlogin.spec.ts >> Admin Flow >> Search and Delete Supplier
- Location: tests\Adminlogin.spec.ts:26:3

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Delete' })

```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - generic [ref=f3e3]:
    - link "Stock Accounting" [ref=f3e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f3e9]: Stock Accounting
    - generic [ref=f3e12]:
      - text: "User Name:"
      - strong [ref=f3e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f3e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f3e17]:
    - list [ref=f3e18]:
      - listitem [ref=f3e19]:
        - link "Dashboard" [ref=f3e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f3e21]:
        - link "Stock Items" [ref=f3e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f3e24]:
        - link "Suppliers" [ref=f3e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f3e26]:
        - link "Purchases" [ref=f3e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f3e28]:
        - link "Customers" [ref=f3e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f3e30]:
        - link "Sales" [ref=f3e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f3e32]:
        - link "Outstandings" [ref=f3e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e35]:
        - link "Administrator" [ref=f3e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e38]:
        - link " Help (Categories)" [ref=f3e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f3e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f3e42]:
        - link " Settings" [ref=f3e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f3e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f3e46]:
        - link " Logout" [ref=f3e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f3e48]: 
          - text: Logout
    - list
  - generic [ref=f3e51]:
    - generic [ref=f3e52]:
      - list [ref=f3e53]:
        - listitem [ref=f3e54]:
          - link "" [ref=f3e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f3e57]: / Suppliers
        - link "" [ref=f3e58] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f3e61]:
        - button "" [ref=f3e62] [cursor=pointer]
        - text:       
      - generic [ref=f3e66]:
        - button "" [ref=f3e67] [cursor=pointer]
        - link "" [ref=f3e69] [cursor=pointer]:
          - /url: a_supplierslist.php?cmd=reset
        - link "" [ref=f3e71] [cursor=pointer]:
          - /url: a_supplierssrch.php
      - button "" [ref=f3e75] [cursor=pointer]
      - generic [ref=f3e79]:
        - generic [ref=f3e80] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f3e81] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f3e82]:
      - generic [ref=f3e83]:
        - generic:
          - generic [ref=f3e84]:
            - generic [ref=f3e85]: Page Size
            - combobox [ref=f3e86]:
              - option "1"
              - option "2"
              - option "3"
              - option "5"
              - option "7"
              - option "10" [selected]
              - option "15"
              - option "20"
              - option "50"
              - option "100"
              - option "500"
              - option "1000"
          - generic [ref=f3e87]: Records 1 to 1 of 1
        - generic [ref=f3e89]:
          - link "+" [ref=f3e92] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f3e95]:
            - button "" [expanded] [active] [ref=f3e96] [cursor=pointer]
            - list [ref=f3e99]:
              - listitem [ref=f3e100]:
                - link " Delete Selected Records" [ref=f3e101] [cursor=pointer]:
                  - /url: ""
                  - generic [ref=f3e102]: 
                  - text: Delete Selected Records
              - listitem [ref=f3e103]:
                - link " Update Selected Records" [ref=f3e104] [cursor=pointer]:
                  - /url: ""
                  - generic [ref=f3e105]: 
                  - text: Update Selected Records
      - generic [ref=f3e108]:
        - table [ref=f3e110]:
          - rowgroup [ref=f3e111]:
            - row [ref=f3e112]:
              - cell [ref=f3e113]:
                - table [ref=f3e114]:
                  - rowgroup [ref=f3e115]:
                    - row [ref=f3e116]:
                      - columnheader [ref=f3e117]:
                        - checkbox [checked] [ref=f3e120]
                      - columnheader [ref=f3e121]
                      - columnheader [ref=f3e123]
                      - columnheader [ref=f3e125]
                      - columnheader [ref=f3e127]
                      - columnheader "Supplier Number" [ref=f3e129]
                      - columnheader "Supplier Name" [ref=f3e134]
                      - columnheader "Contact Person" [ref=f3e139]
                      - columnheader "Phone Number" [ref=f3e144]
                      - columnheader "Mobile Number" [ref=f3e149]
                      - columnheader "Balance" [ref=f3e154]
                      - columnheader "Is Stock Available?" [ref=f3e159]
        - table [ref=f3e165]:
          - rowgroup [ref=f3e166]:
            - row [ref=f3e167]:
              - cell [ref=f3e168]:
                - checkbox [checked] [ref=f3e171]
              - cell "" [ref=f3e172]:
                - generic [ref=f3e174]:
                  - generic [ref=f3e175] [cursor=pointer]: 
                  - text:  
              - cell [ref=f3e176]:
                - generic [ref=f3e178]:
                  - link "Purchase Now" [ref=f3e179] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000041&showdetail=a_purchases_detail
                  - link "" [ref=f3e181] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=41
                  - link "" [ref=f3e183] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=41
                  - link "" [ref=f3e185] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=41
              - cell [ref=f3e187]:
                - generic [ref=f3e189]:
                  - link "Purchases" [ref=f3e191] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000041
                  - text: 
              - cell [ref=f3e192]:
                - generic [ref=f3e194]:
                  - link "Stock Items" [ref=f3e196] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000041
                  - text: 
              - cell "Supplier-00000000041" [ref=f3e197]
              - cell "John" [ref=f3e200]
              - cell "Qedge" [ref=f3e203]
              - cell "345454" [ref=f3e206]
              - cell "5345454" [ref=f3e209]
              - cell "Rp 0.00" [ref=f3e212]
              - cell "No" [ref=f3e215]
          - rowgroup [ref=f3e218]:
            - row [ref=f3e219]:
              - cell [ref=f3e220]
              - cell [ref=f3e222]
              - cell [ref=f3e224]
              - cell [ref=f3e226]
              - cell [ref=f3e228]
              - cell [ref=f3e230]
              - cell [ref=f3e232]
              - cell [ref=f3e234]
              - cell [ref=f3e236]
              - cell [ref=f3e238]
              - cell "Rp 0.00" [ref=f3e240]:
                - generic [ref=f3e242]:
                  - text: ":"
                  - generic [ref=f3e243]: Rp 0.00
              - cell [ref=f3e244]
      - generic [ref=f3e246]:
        - generic:
          - generic [ref=f3e247]:
            - generic [ref=f3e248]: Page Size
            - combobox [ref=f3e249]:
              - option "1"
              - option "2"
              - option "3"
              - option "5"
              - option "7"
              - option "10" [selected]
              - option "15"
              - option "20"
              - option "50"
              - option "100"
              - option "500"
              - option "1000"
          - generic [ref=f3e250]: Records 1 to 1 of 1
        - generic [ref=f3e252]:
          - link "+" [ref=f3e255] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f3e258]:
            - button "" [ref=f3e259] [cursor=pointer]
            - text:  
  - generic [ref=f3e264]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f3e265] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f3e266] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f3e267] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f3e268] [cursor=pointer]:
      - /url: javascript:void(0);
    - generic [ref=f3e269]: Your session will expire in 133 seconds.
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
  68 |     await this.suppliersLink.click()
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
> 79 |     await this.clickonDeleteButton.click()
     |                                    ^ Error: locator.click: Test timeout of 60000ms exceeded.
  80 |   await this.clickonDeleteButton.waitFor()
  81 |     await this.clickonOKButton.click()
  82 |   }
  83 |  
  84 | 
  85 | }
```