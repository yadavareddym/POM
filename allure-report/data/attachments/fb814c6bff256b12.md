# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.check: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('input[type="checkbox"]').first()

```

# Page snapshot

```yaml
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
        - button "" [ref=f6e62] [cursor=pointer]
        - link "" [ref=f6e64] [cursor=pointer]:
          - /url: a_supplierslist.php?cmd=reset
        - link "" [ref=f6e66] [cursor=pointer]:
          - /url: a_supplierssrch.php
      - button "" [ref=f6e70] [cursor=pointer]
      - generic [ref=f6e74]:
        - generic [ref=f6e75] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f6e76] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f6e82]:
      - textbox "Search" [ref=f6e83]: Supplier-00000002716
      - generic [ref=f6e84]:
        - button [ref=f6e85] [cursor=pointer]
        - button "Search" [ref=f6e87] [cursor=pointer]
    - generic [ref=f6e88]:
      - link "+" [ref=f6e93] [cursor=pointer]:
        - /url: a_suppliersadd.php?showdetail=
      - generic [ref=f6e96]:
        - table [ref=f6e98]:
          - rowgroup [ref=f6e99]:
            - row [ref=f6e100]:
              - cell [ref=f6e101]:
                - table [ref=f6e102]:
                  - rowgroup [ref=f6e103]:
                    - row [ref=f6e104]:
                      - columnheader "Supplier Number" [ref=f6e105]
                      - columnheader "Supplier Name" [ref=f6e110]
                      - columnheader "Contact Person" [ref=f6e115]
                      - columnheader "Phone Number" [ref=f6e120]
                      - columnheader "Mobile Number" [ref=f6e125]
                      - columnheader "Balance" [ref=f6e130]
                      - columnheader "Is Stock Available?" [ref=f6e135]
        - table [ref=f6e141]:
          - rowgroup [ref=f6e142]:
            - row [ref=f6e143]:
              - cell [ref=f6e144]
              - cell [ref=f6e147]
              - cell [ref=f6e150]
              - cell [ref=f6e153]
              - cell [ref=f6e156]
              - cell [ref=f6e159]
              - cell [ref=f6e162]
          - rowgroup [ref=f6e165]:
            - row [ref=f6e166]:
              - cell [ref=f6e167]
              - cell [ref=f6e169]
              - cell [ref=f6e171]
              - cell [ref=f6e173]
              - cell [ref=f6e175]
              - cell [ref=f6e177]:
                - generic: ":"
              - cell [ref=f6e178]
      - link "+" [ref=f6e184] [cursor=pointer]:
        - /url: a_suppliersadd.php?showdetail=
  - generic [ref=f6e188]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f6e189] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f6e190] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f6e191] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f6e192] [cursor=pointer]:
      - /url: javascript:void(0);
    - generic [ref=f6e193]: Your session will expire in 133 seconds.
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test"
  2  | 
  3  | test('LoginPage', async ({ page }) => {
  4  | 
  5  |     await page.goto('http://webapp.qedgetech.com/')
  6  |     await page.waitForLoadState('load')
  7  |     await page.getByRole('textbox', { name: "User Name" }).fill('admin')
  8  |     await page.getByRole('textbox', { name: "Password" }).fill('master')
  9  |     await page.getByRole('button', { name: "Login" }).click()
  10 |     await page.waitForLoadState('load')
  11 |     await page.locator('#ewPageCaption').isVisible()  
  12 |     await page.waitForLoadState('load')
  13 |     await page.getByRole('link', { name: 'Suppliers' }).click()
  14 |     await page.waitForLoadState('load')
  15 |     await page.locator('div[class="panel-heading ewGridUpperPanel"] span[class="glyphicon glyphicon-plus ewIcon"]').click()
  16 |      await page.getByRole('textbox', { name: "Supplier Name" }).fill('RamakrishnaReddy')
  17 |    await page.getByRole('textbox', { name: "Address" }).fill('Hyderabad')
  18 |    await page.getByRole('textbox', { name: "City" }).fill('Hyderabad')
  19 |    await page.getByRole('textbox', { name: "Country" }).fill('India')
  20 |    await page.getByRole('textbox', { name: "Contact Person" }).fill('RamakrishnaReddy')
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
  33 |     await page.getByRole('textbox', { name: "Search" }).fill('Supplier-00000002718')
  34 |       await page.waitForLoadState('load')
  35 |     await page.getByRole('button', { name: "Search" }).click()
  36 |      await page.waitForLoadState('load')
> 37 |     await page.locator('input[type="checkbox"]').nth(0).check()
     |                                                         ^ Error: locator.check: Test timeout of 60000ms exceeded.
  38 |      await page.waitForLoadState('load')
  39 |     await expect(page.locator('input[type="checkbox"]').nth(1)).toBeChecked()
  40 |     await page.waitForLoadState('load')
  41 |       await page.locator('button[class="dropdown-toggle btn btn-default btn-sm btn-sm"]').first().click()
  42 |        await page.waitForLoadState('load')
  43 | await page.keyboard.press('ArrowDown')
  44 |   await page.waitForLoadState('load')
  45 | await page.keyboard.press('Enter')
  46 |         await page.waitForLoadState('load')
  47 |         await page.getByRole('button', { name: "OK" }).click()
  48 | })
```