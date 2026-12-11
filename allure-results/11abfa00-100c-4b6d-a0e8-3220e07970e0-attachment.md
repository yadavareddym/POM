# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Error: keyboard.press: Unknown key: "alt"
```

# Page snapshot

```yaml
- generic [ref=f6e1]:
  - generic [ref=f6e2]:
    - generic [ref=f6e3]:
      - link "Stock Accounting" [ref=f6e6] [cursor=pointer]:
        - /url: .
      - strong [ref=f6e9]: Stock Accounting
      - generic [ref=f6e12]:
        - text: "User Name:"
        - strong [ref=f6e13]: Administrator
        - text: "|"
        - link "Logout" [ref=f6e14] [cursor=pointer]:
          - /url: javascript:void(0);
    - text:                             
    - generic [ref=f6e17]:
      - list [ref=f6e18]:
        - listitem [ref=f6e19]:
          - link "Dashboard" [ref=f6e20] [cursor=pointer]:
            - /url: dashboard.php
        - listitem [ref=f6e21]:
          - link "Stock Items" [ref=f6e22] [cursor=pointer]:
            - /url: a_stock_itemslist.php?cmd=resetall
        - listitem [ref=f6e24]:
          - link "Suppliers" [ref=f6e25] [cursor=pointer]:
            - /url: a_supplierslist.php
        - listitem [ref=f6e26]:
          - link "Purchases" [ref=f6e27] [cursor=pointer]:
            - /url: a_purchaseslist.php?cmd=resetall
        - listitem [ref=f6e28]:
          - link "Customers" [ref=f6e29] [cursor=pointer]:
            - /url: a_customerslist.php
        - listitem [ref=f6e30]:
          - link "Sales" [ref=f6e31] [cursor=pointer]:
            - /url: a_saleslist.php?cmd=resetall
        - listitem [ref=f6e32]:
          - link "Outstandings" [ref=f6e33] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f6e35]:
          - link "Administrator" [ref=f6e36] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f6e38]:
          - link " Help (Categories)" [ref=f6e39] [cursor=pointer]:
            - /url: help_categorieslist.php
            - generic [ref=f6e40]: 
            - text: Help (Categories)
          - text:   
        - listitem [ref=f6e42]:
          - link " Settings" [ref=f6e43] [cursor=pointer]:
            - /url: "#"
            - generic [ref=f6e44]: 
            - text: Settings
          - text:          
        - listitem [ref=f6e46]:
          - link " Logout" [ref=f6e47] [cursor=pointer]:
            - /url: logout.php
            - generic [ref=f6e48]: 
            - text: Logout
      - list
    - generic [ref=f6e51]:
      - generic [ref=f6e52]:
        - list [ref=f6e53]:
          - listitem [ref=f6e54]:
            - link "" [ref=f6e55] [cursor=pointer]:
              - /url: index.php
          - listitem [ref=f6e57]: / Suppliers
          - link "" [ref=f6e58] [cursor=pointer]:
            - /url: javascript:void(0);
        - generic [ref=f6e61]:
          - button "" [ref=f6e62] [cursor=pointer]
          - text:       
        - generic [ref=f6e66]:
          - button "" [ref=f6e67] [cursor=pointer]
          - link "" [ref=f6e69] [cursor=pointer]:
            - /url: a_supplierslist.php?cmd=reset
          - link "" [ref=f6e71] [cursor=pointer]:
            - /url: a_supplierssrch.php
        - button "" [ref=f6e75] [cursor=pointer]
        - generic [ref=f6e79]:
          - generic [ref=f6e80] [cursor=pointer]:
            - radio "en" [checked]
            - text: en
          - generic [ref=f6e81] [cursor=pointer]:
            - radio "id"
            - text: id
      - generic [ref=f6e86]:
        - textbox "Search" [ref=f6e87]: Supplier-00000002727
        - generic [ref=f6e88]:
          - button [ref=f6e89] [cursor=pointer]
          - button "Search" [ref=f6e91] [cursor=pointer]
      - generic [ref=f6e92]:
        - generic [ref=f6e93]:
          - generic:
            - generic [ref=f6e94]:
              - generic [ref=f6e95]: Page Size
              - combobox [ref=f6e96]:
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
            - generic [ref=f6e97]: Records 1 to 1 of 1
          - generic [ref=f6e99]:
            - link "+" [ref=f6e102] [cursor=pointer]:
              - /url: a_suppliersadd.php?showdetail=
            - generic [ref=f6e105]:
              - button "" [active] [ref=f6e106] [cursor=pointer]
              - text:  
        - generic [ref=f6e111]:
          - table [ref=f6e113]:
            - rowgroup [ref=f6e114]:
              - row [ref=f6e115]:
                - cell [ref=f6e116]:
                  - table [ref=f6e117]:
                    - rowgroup [ref=f6e118]:
                      - row [ref=f6e119]:
                        - columnheader [ref=f6e120]:
                          - checkbox [checked] [ref=f6e123]
                        - columnheader [ref=f6e124]
                        - columnheader [ref=f6e126]
                        - columnheader [ref=f6e128]
                        - columnheader [ref=f6e130]
                        - columnheader "Supplier Number" [ref=f6e132]
                        - columnheader "Supplier Name" [ref=f6e137]
                        - columnheader "Contact Person" [ref=f6e142]
                        - columnheader "Phone Number" [ref=f6e147]
                        - columnheader "Mobile Number" [ref=f6e152]
                        - columnheader "Balance" [ref=f6e157]
                        - columnheader "Is Stock Available?" [ref=f6e162]
          - table [ref=f6e168]:
            - rowgroup [ref=f6e169]:
              - row [ref=f6e170]:
                - cell [ref=f6e171]:
                  - checkbox [checked] [ref=f6e174]
                - cell "" [ref=f6e175]:
                  - generic [ref=f6e177]:
                    - generic [ref=f6e178] [cursor=pointer]: 
                    - text:  
                - cell [ref=f6e179]:
                  - generic [ref=f6e181]:
                    - link "Purchase Now" [ref=f6e182] [cursor=pointer]:
                      - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002727&showdetail=a_purchases_detail
                    - link "" [ref=f6e184] [cursor=pointer]:
                      - /url: a_suppliersview.php?showdetail=&Supplier_ID=2730
                    - link "" [ref=f6e186] [cursor=pointer]:
                      - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2730
                    - link "" [ref=f6e188] [cursor=pointer]:
                      - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2730
                - cell [ref=f6e190]:
                  - generic [ref=f6e192]:
                    - link "Purchases" [ref=f6e194] [cursor=pointer]:
                      - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002727
                    - text: 
                - cell [ref=f6e195]:
                  - generic [ref=f6e197]:
                    - link "Stock Items" [ref=f6e199] [cursor=pointer]:
                      - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002727
                    - text: 
                - cell "Supplier-00000002727" [ref=f6e200]
                - cell "RamakrishnaReddy" [ref=f6e203]
                - cell "RamakrishnaReddy" [ref=f6e206]
                - cell "1234567890" [ref=f6e209]
                - cell "9849017087" [ref=f6e212]
                - cell "Rp 0.00" [ref=f6e215]
                - cell "No" [ref=f6e218]
            - rowgroup [ref=f6e221]:
              - row [ref=f6e222]:
                - cell [ref=f6e223]
                - cell [ref=f6e225]
                - cell [ref=f6e227]
                - cell [ref=f6e229]
                - cell [ref=f6e231]
                - cell [ref=f6e233]
                - cell [ref=f6e235]
                - cell [ref=f6e237]
                - cell [ref=f6e239]
                - cell [ref=f6e241]
                - cell "Rp 0.00" [ref=f6e243]:
                  - generic [ref=f6e245]:
                    - text: ":"
                    - generic [ref=f6e246]: Rp 0.00
                - cell [ref=f6e247]
        - generic [ref=f6e249]:
          - generic:
            - generic [ref=f6e250]:
              - generic [ref=f6e251]: Page Size
              - combobox [ref=f6e252]:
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
            - generic [ref=f6e253]: Records 1 to 1 of 1
          - generic [ref=f6e255]:
            - link "+" [ref=f6e258] [cursor=pointer]:
              - /url: a_suppliersadd.php?showdetail=
            - generic [ref=f6e261]:
              - button "" [ref=f6e262] [cursor=pointer]
              - text:  
    - generic [ref=f6e267]:
      - text: ©2015
      - link "Masino Sinaga" [ref=f6e268] [cursor=pointer]:
        - /url: http://www.ilovephpmaker.com
      - text: . All rights reserved. |
      - link "Terms and Conditions" [ref=f6e269] [cursor=pointer]:
        - /url: javascript:void(0);
      - text: "|"
      - link "About Us" [ref=f6e270] [cursor=pointer]:
        - /url: javascript:void(0);
      - text: "|"
      - link "Back to Top" [ref=f6e271] [cursor=pointer]:
        - /url: javascript:void(0);
      - generic [ref=f6e272]: Your session will expire in 173 seconds.
  - tooltip "Actions" [ref=f6e273]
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
  26 |     await page.waitForLoadState('load')
  27 |     await page.getByRole('button', { name: "OK!" }).click()
  28 |         await page.waitForLoadState('load')
  29 |     await page.getByRole('link', { name: 'Suppliers' }).click() 
  30 |         await page.waitForLoadState('load')
  31 |     await page.locator('span[class="glyphicon glyphicon-search ewIcon"]').click()
  32 |         await page.waitForLoadState('load')
  33 |     await page.getByRole('textbox', { name: "Search" }).fill('Supplier-00000002727')
  34 |       await page.waitForLoadState('load')
  35 |     await page.getByRole('button', { name: "Search" }).click()
  36 |      await page.waitForLoadState('load')
  37 |     await page.locator('input[type="checkbox"]').nth(0).check()
  38 |      await page.waitForLoadState('load')
  39 |     await expect(page.locator('input[type="checkbox"]').nth(1)).toBeChecked()
  40 |     await page.waitForLoadState('load')
  41 |       await page.locator('button[class="dropdown-toggle btn btn-default btn-sm btn-sm"]').nth(0).click()
  42 |        await page.waitForTimeout(3000)
  43 | await page.locator('#key').first().check()
  44 |   await page.waitForTimeout(3000)
  45 |   await page.locator('[data-caption="Actions"]').first().click()
  46 |  await page.waitForTimeout(3000)
> 47 |        await page.keyboard.press('alt+ArrowDown')
     |                            ^ Error: keyboard.press: Unknown key: "alt"
  48 |        await page.waitForTimeout(3000)
  49 |        await page.keyboard.press('Enter')
  50 |        await page.waitForTimeout(3000)
  51 |        await page.getByRole('button', { name: "OK" }).click()
  52 |   await page.waitForTimeout(3000)
  53 | })
```