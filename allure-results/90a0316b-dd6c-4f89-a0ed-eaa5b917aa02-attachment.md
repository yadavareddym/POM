# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Error: locator.click: Error: strict mode violation: locator('.table.ewTable tbody tr td :nth-child(1)') resolved to 57 elements:
    1) <div>…</div> aka locator('.ewListOptionBody > div').first()
    2) <span class="a_suppliers_checkbox" id="el1_a_suppliers_checkbox">…</span> aka locator('#el1_a_suppliers_checkbox')
    3) <input value="6" name="key_m[]" type="checkbox" onclick="ew_ClickMultiCheckbox(event);"/> aka locator('input[name="key_m[]"]')
    4) <div>…</div> aka locator('div').filter({ hasText: /^PurchasesStock Items$/ }).first()
    5) <span class="a_suppliers_preview" id="el1_a_suppliers_preview">…</span> aka locator('#el1_a_suppliers_preview')
    6) <span class="ewPreviewRowBtn icon-expand"></span> aka locator('.ewPreviewRowBtn')
    7) <li>…</li> aka locator('#el1_a_suppliers_preview li').filter({ hasText: /^Purchases$/ })
    8) <a href="#" data-toggle="tab" data-table="a_purchases" data-url="a_purchasespreview.php?t=a_suppliers&f=8hJrrwSxuu6-zyDuD6NwfIJq7RdmlR5J4tr_fb3UH6C1HMMbVXRMEg..">Purchases</a> aka locator('#el1_a_suppliers_preview').getByText('Purchases')
    9) <a href="#" data-toggle="tab" data-table="a_stock_items" data-url="a_stock_itemspreview.php?t=a_suppliers&f=LXtqEnX4HJ2e5NxqL74EyOLgunJAMj_ERgcLX6_7L0P4drAd0JnIHnkDMrU.">Stock Items</a> aka locator('#el1_a_suppliers_preview').getByText('Stock Items')
    10) <button title="" type="button" class="btn btn-default btn-sm" data-original-title="Purchases" onclick="window.location='a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006'">…</button> aka locator('.hide > div > .btn').first()
    ...

Call log:
  - waiting for locator('.table.ewTable tbody tr td :nth-child(1)')

```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - link "Stock Accounting" [ref=f5e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f5e9]: Stock Accounting
    - generic [ref=f5e12]:
      - text: "User Name:"
      - strong [ref=f5e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f5e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f5e17]:
    - list [ref=f5e18]:
      - listitem [ref=f5e19]:
        - link "Dashboard" [ref=f5e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f5e21]:
        - link "Stock Items" [ref=f5e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f5e24]:
        - link "Suppliers" [ref=f5e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f5e26]:
        - link "Purchases" [ref=f5e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f5e28]:
        - link "Customers" [ref=f5e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f5e30]:
        - link "Sales" [ref=f5e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f5e32]:
        - link "Outstandings" [ref=f5e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f5e35]:
        - link "Administrator" [ref=f5e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f5e38]:
        - link " Help (Categories)" [ref=f5e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f5e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f5e42]:
        - link " Settings" [ref=f5e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f5e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f5e46]:
        - link " Logout" [ref=f5e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f5e48]: 
          - text: Logout
    - list
  - generic [ref=f5e51]:
    - generic [ref=f5e52]:
      - list [ref=f5e53]:
        - listitem [ref=f5e54]:
          - link "" [ref=f5e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f5e57]: / Suppliers
        - link "" [ref=f5e58] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f5e61]:
        - button "" [ref=f5e62] [cursor=pointer]
        - text:       
      - generic [ref=f5e66]:
        - button "" [ref=f5e67] [cursor=pointer]
        - link "" [ref=f5e69] [cursor=pointer]:
          - /url: a_supplierslist.php?cmd=reset
        - link "" [ref=f5e71] [cursor=pointer]:
          - /url: a_supplierssrch.php
      - button "" [ref=f5e75] [cursor=pointer]
      - generic [ref=f5e79]:
        - generic [ref=f5e80] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f5e81] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f5e86]:
      - textbox "Search" [ref=f5e87]: Supplier-00000000006
      - generic [ref=f5e88]:
        - button [ref=f5e89] [cursor=pointer]
        - button "Search" [ref=f5e91] [cursor=pointer]
    - generic [ref=f5e92]:
      - generic [ref=f5e93]:
        - generic:
          - generic [ref=f5e94]:
            - generic [ref=f5e95]: Page Size
            - combobox [ref=f5e96]:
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
          - generic [ref=f5e97]: Records 1 to 1 of 1
        - generic [ref=f5e99]:
          - link "+" [ref=f5e102] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f5e105]:
            - button "" [ref=f5e106] [cursor=pointer]
            - text:  
      - generic [ref=f5e111]:
        - table [ref=f5e113]:
          - rowgroup [ref=f5e114]:
            - row [ref=f5e115]:
              - cell [ref=f5e116]:
                - table [ref=f5e117]:
                  - rowgroup [ref=f5e118]:
                    - row [ref=f5e119]:
                      - columnheader [ref=f5e120]:
                        - checkbox [ref=f5e123]
                      - columnheader [ref=f5e124]
                      - columnheader [ref=f5e126]
                      - columnheader [ref=f5e128]
                      - columnheader [ref=f5e130]
                      - columnheader "Supplier Number" [ref=f5e132]
                      - columnheader "Supplier Name" [ref=f5e137]
                      - columnheader "Contact Person" [ref=f5e142]
                      - columnheader "Phone Number" [ref=f5e147]
                      - columnheader "Mobile Number" [ref=f5e152]
                      - columnheader "Balance" [ref=f5e157]
                      - columnheader "Is Stock Available?" [ref=f5e162]
        - table [ref=f5e168]:
          - rowgroup [ref=f5e169]:
            - row [ref=f5e170]:
              - cell [ref=f5e171]:
                - checkbox [ref=f5e174]
              - cell "" [ref=f5e175]:
                - generic [ref=f5e177]:
                  - generic [ref=f5e178] [cursor=pointer]: 
                  - text:  
              - cell [ref=f5e179]:
                - generic [ref=f5e181]:
                  - link "Purchase Now" [ref=f5e182] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000006&showdetail=a_purchases_detail
                  - link "" [ref=f5e184] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=6
                  - link "" [ref=f5e186] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=6
                  - link "" [ref=f5e188] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=6
              - cell [ref=f5e190]:
                - generic [ref=f5e192]:
                  - link "Purchases" [ref=f5e194] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
                  - text: 
              - cell [ref=f5e195]:
                - generic [ref=f5e197]:
                  - link "Stock Items" [ref=f5e199] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
                  - text: 
              - cell "Supplier-00000000006" [ref=f5e200]
              - cell "hfghgf" [ref=f5e203]
              - cell "hgf" [ref=f5e206]
              - cell "hgf" [ref=f5e209]
              - cell "hg" [ref=f5e212]
              - cell "Rp 0.00" [ref=f5e215]
              - cell "No" [ref=f5e218]
          - rowgroup [ref=f5e221]:
            - row [ref=f5e222]:
              - cell [ref=f5e223]
              - cell [ref=f5e225]
              - cell [ref=f5e227]
              - cell [ref=f5e229]
              - cell [ref=f5e231]
              - cell [ref=f5e233]
              - cell [ref=f5e235]
              - cell [ref=f5e237]
              - cell [ref=f5e239]
              - cell [ref=f5e241]
              - cell "Rp 0.00" [ref=f5e243]:
                - generic [ref=f5e245]:
                  - text: ":"
                  - generic [ref=f5e246]: Rp 0.00
              - cell [ref=f5e247]
      - generic [ref=f5e249]:
        - generic:
          - generic [ref=f5e250]:
            - generic [ref=f5e251]: Page Size
            - combobox [ref=f5e252]:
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
          - generic [ref=f5e253]: Records 1 to 1 of 1
        - generic [ref=f5e255]:
          - link "+" [ref=f5e258] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f5e261]:
            - button "" [ref=f5e262] [cursor=pointer]
            - text:  
  - generic [ref=f5e267]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f5e268] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f5e269] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f5e270] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f5e271] [cursor=pointer]:
      - /url: javascript:void(0);
    - generic [ref=f5e272]: Your session will expire in 179 seconds.
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test"
  2  | 
  3  | test('LoginPage', async ({ page }) => {
  4  | 
  5  |     await page.goto(process.env.BASE_URL!)
  6  |     await page.waitForLoadState('load')
  7  |     await page.getByRole('textbox', { name: "User Name" }).fill(process.env.BASE_USERNAME!)
  8  |     await page.getByRole('textbox', { name: "Password" }).fill(process.env.BASE_PASSWORD!)
  9  |     await page.getByRole('button', { name: "Login" }).click()
  10 |     await page.waitForLoadState('load')
  11 |     await page.locator('#ewPageCaption').isVisible()  
  12 |     await page.waitForLoadState('load')
  13 |     await page.getByRole('link', { name: 'Suppliers' }).click()
  14 |     await page.waitForLoadState('load')
  15 |     await page.locator('div[class="panel-heading ewGridUpperPanel"] span[class="glyphicon glyphicon-plus ewIcon"]').click()
  16 |      await page.getByRole('textbox', { name: "Supplier Name" }).fill('Akhila')
  17 |    await page.getByRole('textbox', { name: "Address" }).fill('Hyderabad')
  18 |    await page.getByRole('textbox', { name: "City" }).fill('Hyderabad')
  19 |    await page.getByRole('textbox', { name: "Country" }).fill('India')
  20 |    await page.getByRole('textbox', { name: "Contact Person" }).fill('Akhila')
  21 |    await page.getByRole('textbox', { name: "Phone Number" }).fill('1234567890')
  22 |    await page.getByRole('textbox', { name: "Email" }).fill('ramakrishna.reddy@example.com')
  23 |     await page.getByRole('textbox', { name: "Mobile Number" }).fill('9849017087')
  24 |     await page.getByRole('textbox', { name: "Notes" }).fill('This is a test note.')
  25 |     await page.getByRole('button', { name: "Add" }).click()
  26 |   await page.getByRole('button', { name: "OK!" }).click()
  27 |     await page.waitForTimeout(3000)
  28 |     await page.getByRole('button', { name: "OK" }).click()
  29 |      await page.waitForTimeout(3000)
  30 |   const searchPanel = page.locator('#psearch');
  31 | 
  32 |     if (await searchPanel.isVisible()) {
  33 | 
  34 |         console.log('Search panel is available');
  35 | 
  36 |         await searchPanel.fill('Supplier-00000000006');
  37 | await page.waitForTimeout(3000)
  38 |     } else {
  39 | 
  40 |         console.log('Search panel is not available');
  41 | 
  42 |         await page.locator('[data-toggle="button"]').click();
  43 | await page.waitForTimeout(3000)
  44 |         await page.locator('#psearch').fill('Supplier-00000000006');
  45 | await page.waitForTimeout(3000)
  46 | 
  47 |     }
  48 | await page.getByRole('button', { name: "Search" }).click()
  49 | await page.waitForTimeout(3000)
> 50 | await page.locator('.table.ewTable tbody tr td :nth-child(1)').click()
     |                                                                ^ Error: locator.click: Error: strict mode violation: locator('.table.ewTable tbody tr td :nth-child(1)') resolved to 57 elements:
  51 | await page.waitForTimeout(3000)
  52 | await page.locator('[data-original-title="Actions"]').first().click()
  53 | await page.waitForTimeout(3000)
  54 | await page.locator('a.ewAction.ewMultiDelete').first().click()
  55 | await page.waitForTimeout(3000)
  56 | await page.getByRole('button', { name: "OK" }).click()
  57 | await page.waitForTimeout(3000)
  58 |    
  59 | })
```