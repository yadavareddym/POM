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
Error: locator.fill: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Supplier Number *' })
    - locator resolved to <input size="30" type="text" maxlength="20" placeholder="" readonly="readonly" class="form-control" id="x_Supplier_Number" data-table="a_suppliers" name="x_Supplier_Number" value="Supplier-00000002863" data-field="x_Supplier_Number"/>
    - fill("Akhila")
  - attempting fill action
    2 × waiting for element to be visible, enabled and editable
      - element is not editable
    - retrying fill action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and editable
      - element is not editable
    - retrying fill action
      - waiting 100ms
    108 × waiting for element to be visible, enabled and editable
        - element is not editable
      - retrying fill action
        - waiting 500ms
    - waiting for element to be visible, enabled and editable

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
        - listitem [ref=f3e57]:
          - text: /
          - link "Suppliers" [ref=f3e58] [cursor=pointer]:
            - /url: a_supplierslist.php
        - listitem [ref=f3e59]: / Add
        - link "" [ref=f3e60] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f3e63]:
        - generic [ref=f3e64] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f3e65] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f3e66]:
      - generic [ref=f3e67]:
        - generic [ref=f3e68]:
          - generic [ref=f3e69]: Supplier Number *
          - textbox "Supplier Number *" [active] [ref=f3e73]:
            - /placeholder: ""
            - text: Supplier-00000002863
        - generic [ref=f3e74]:
          - generic [ref=f3e75]: Supplier Name *
          - textbox "Supplier Name *" [ref=f3e79]:
            - /placeholder: Supplier Name
        - generic [ref=f3e80]:
          - generic [ref=f3e81]: Address *
          - textbox "Address *" [ref=f3e85]:
            - /placeholder: Address
        - generic [ref=f3e86]:
          - generic [ref=f3e87]: City *
          - textbox "City *" [ref=f3e91]:
            - /placeholder: City
        - generic [ref=f3e92]:
          - generic [ref=f3e93]: Country *
          - textbox "Country *" [ref=f3e97]:
            - /placeholder: Country
        - generic [ref=f3e98]:
          - generic [ref=f3e99]: Contact Person *
          - textbox "Contact Person *" [ref=f3e103]:
            - /placeholder: Contact Person
        - generic [ref=f3e104]:
          - generic [ref=f3e105]: Phone Number *
          - textbox "Phone Number *" [ref=f3e109]:
            - /placeholder: Phone Number
        - generic [ref=f3e110]:
          - generic [ref=f3e111]: Email *
          - textbox "Email *" [ref=f3e115]:
            - /placeholder: Email
        - generic [ref=f3e116]:
          - generic [ref=f3e117]: Mobile Number *
          - textbox "Mobile Number *" [ref=f3e121]:
            - /placeholder: Mobile Number
        - generic [ref=f3e122]:
          - generic [ref=f3e123]: Notes *
          - textbox "Notes *" [ref=f3e127]:
            - /placeholder: Notes
      - generic [ref=f3e129]:
        - button "Add" [ref=f3e130] [cursor=pointer]
        - button "Cancel" [ref=f3e131] [cursor=pointer]
  - generic [ref=f3e133]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f3e134] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f3e135] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f3e136] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f3e137] [cursor=pointer]:
      - /url: javascript:void(0);
    - generic [ref=f3e138]: Your session will expire in 127 seconds.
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
  15 |     await page.locator('[data-phrase="AddLink"]').first().click()
> 16 |      await page.getByRole('textbox', { name: "Supplier Number *" }).fill('Akhila')
     |                                                                     ^ Error: locator.fill: Test timeout of 60000ms exceeded.
  17 | //    await page.getByRole('textbox', { name: "Address" }).fill('Hyderabad')
  18 | //    await page.getByRole('textbox', { name: "City" }).fill('Hyderabad')
  19 | //    await page.getByRole('textbox', { name: "Country" }).fill('India')
  20 | //    await page.getByRole('textbox', { name: "Contact Person" }).fill('Akhila')
  21 | //    await page.getByRole('textbox', { name: "Phone Number" }).fill('1234567890')
  22 | //    await page.getByRole('textbox', { name: "Email" }).fill('ramakrishna.reddy@example.com')
  23 | //     await page.getByRole('textbox', { name: "Mobile Number" }).fill('9849017087')
  24 | //     await page.getByRole('textbox', { name: "Notes" }).fill('This is a test note.')
  25 | //     await page.getByRole('button', { name: "Add" }).click()
  26 | //   await page.getByRole('button', { name: "OK!" }).click()
  27 | //     await page.waitForTimeout(3000)
  28 | //     await page.getByRole('button', { name: "OK" }).click()
  29 | //      await page.waitForTimeout(3000)
  30 | //   const searchPanel = page.locator('#psearch');
  31 | 
  32 | //     if (await searchPanel.isVisible()) {
  33 | 
  34 | //         console.log('Search panel is available');
  35 | 
  36 | //         await searchPanel.fill('Supplier-00000002731');
  37 | // await page.waitForTimeout(3000)
  38 | //     } else {
  39 | 
  40 | //         console.log('Search panel is not available');
  41 | 
  42 | //         await page.locator('[data-toggle="button"]').click();
  43 | // await page.waitForTimeout(3000)
  44 | //         await page.locator('#psearch').fill('Supplier-00000002737')
  45 | // await page.waitForTimeout(3000)
  46 | // await page.getByRole('button', { name: "Search" }).click()
  47 | // await page.waitForTimeout(3000)
  48 | // await page.locator('.table.ewTable tbody tr span').first().click()
  49 | // await page.waitForTimeout(3000)
  50 | // await page.locator('[data-original-title="Actions"]').first().click()
  51 | // await page.waitForTimeout(3000)
  52 | // await page.locator('a.ewAction.ewMultiDelete').first().click()
  53 | // await page.waitForTimeout(3000)
  54 | // await page.getByRole('button', { name: "OK" }).click()
  55 | // await page.waitForTimeout(3000)
  56 | //     }
  57 | 
  58 | })
```