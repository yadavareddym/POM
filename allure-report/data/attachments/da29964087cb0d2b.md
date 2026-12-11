# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'OK!' })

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
      - generic [ref=f6e87]:
        - textbox "Search" [ref=f6e88]: Supplier-00000002711
        - generic [ref=f6e89]:
          - button [ref=f6e90] [cursor=pointer]
          - button "Search" [ref=f6e92] [cursor=pointer]
      - generic [ref=f6e93]:
        - generic [ref=f6e94]:
          - generic:
            - generic [ref=f6e95]:
              - generic [ref=f6e96]: Page Size
              - combobox [ref=f6e97]:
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
            - generic [ref=f6e98]: Records 1 to 1 of 1
          - generic [ref=f6e100]:
            - link "+" [ref=f6e103] [cursor=pointer]:
              - /url: a_suppliersadd.php?showdetail=
            - generic [ref=f6e106]:
              - button "" [ref=f6e107] [cursor=pointer]
              - text:  
        - generic [ref=f6e112]:
          - table [ref=f6e114]:
            - rowgroup [ref=f6e115]:
              - row [ref=f6e116]:
                - cell [ref=f6e117]:
                  - table [ref=f6e118]:
                    - rowgroup [ref=f6e119]:
                      - row [ref=f6e120]:
                        - columnheader [ref=f6e121]:
                          - checkbox [checked] [ref=f6e124]
                        - columnheader [ref=f6e125]
                        - columnheader [ref=f6e127]
                        - columnheader [ref=f6e129]
                        - columnheader [ref=f6e131]
                        - columnheader "Supplier Number" [ref=f6e133]
                        - columnheader "Supplier Name" [ref=f6e138]
                        - columnheader "Contact Person" [ref=f6e143]
                        - columnheader "Phone Number" [ref=f6e148]
                        - columnheader "Mobile Number" [ref=f6e153]
                        - columnheader "Balance" [ref=f6e158]
                        - columnheader "Is Stock Available?" [ref=f6e163]
          - table [ref=f6e169]:
            - rowgroup [ref=f6e170]:
              - row [ref=f6e171]:
                - cell [ref=f6e172]:
                  - checkbox [checked] [ref=f6e175]
                - cell "" [ref=f6e176]:
                  - generic [ref=f6e178]:
                    - generic [ref=f6e179] [cursor=pointer]: 
                    - text:  
                - cell [ref=f6e180]:
                  - generic [ref=f6e182]:
                    - link "Purchase Now" [ref=f6e183] [cursor=pointer]:
                      - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002711&showdetail=a_purchases_detail
                    - link "" [ref=f6e185] [cursor=pointer]:
                      - /url: a_suppliersview.php?showdetail=&Supplier_ID=2714
                    - link "" [ref=f6e187] [cursor=pointer]:
                      - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2714
                    - link "" [ref=f6e189] [cursor=pointer]:
                      - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2714
                - cell [ref=f6e191]:
                  - generic [ref=f6e193]:
                    - link "Purchases" [ref=f6e195] [cursor=pointer]:
                      - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002711
                    - text: 
                - cell [ref=f6e196]:
                  - generic [ref=f6e198]:
                    - link "Stock Items" [ref=f6e200] [cursor=pointer]:
                      - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002711
                    - text: 
                - cell "Supplier-00000002711" [ref=f6e201]
                - cell "RamakrishnaReddy" [ref=f6e204]
                - cell "RamakrishnaReddy" [ref=f6e207]
                - cell "1234567890" [ref=f6e210]
                - cell "9849017087" [ref=f6e213]
                - cell "Rp 0.00" [ref=f6e216]
                - cell "No" [ref=f6e219]
            - rowgroup [ref=f6e222]:
              - row [ref=f6e223]:
                - cell [ref=f6e224]
                - cell [ref=f6e226]
                - cell [ref=f6e228]
                - cell [ref=f6e230]
                - cell [ref=f6e232]
                - cell [ref=f6e234]
                - cell [ref=f6e236]
                - cell [ref=f6e238]
                - cell [ref=f6e240]
                - cell [ref=f6e242]
                - cell "Rp 0.00" [ref=f6e244]:
                  - generic [ref=f6e246]:
                    - text: ":"
                    - generic [ref=f6e247]: Rp 0.00
                - cell [ref=f6e248]
        - generic [ref=f6e250]:
          - generic:
            - generic [ref=f6e251]:
              - generic [ref=f6e252]: Page Size
              - combobox [ref=f6e253]:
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
            - generic [ref=f6e254]: Records 1 to 1 of 1
          - generic [ref=f6e256]:
            - link "+" [ref=f6e259] [cursor=pointer]:
              - /url: a_suppliersadd.php?showdetail=
            - generic [ref=f6e262]:
              - button "" [ref=f6e263] [cursor=pointer]
              - text:  
    - generic [ref=f6e268]:
      - text: ©2015
      - link "Masino Sinaga" [ref=f6e269] [cursor=pointer]:
        - /url: http://www.ilovephpmaker.com
      - text: . All rights reserved. |
      - link "Terms and Conditions" [ref=f6e270] [cursor=pointer]:
        - /url: javascript:void(0);
      - text: "|"
      - link "About Us" [ref=f6e271] [cursor=pointer]:
        - /url: javascript:void(0);
      - text: "|"
      - link "Back to Top" [ref=f6e272] [cursor=pointer]:
        - /url: javascript:void(0);
      - generic [ref=f6e273]: Your session will expire in 168 seconds.
  - tooltip "Actions" [ref=f6e274]
  - generic [ref=f6e277]:
    - button [ref=f6e278] [cursor=pointer]
    - generic [ref=f6e279]:
      - button [ref=f6e280] [cursor=pointer]
      - button [ref=f6e281] [cursor=pointer]
    - generic [ref=f6e282]: Confirm
    - generic [ref=f6e283]: Do you want to delete the selected record(s)?
    - generic [ref=f6e287]:
      - button "OK" [ref=f6e288] [cursor=pointer]
      - button "Cancel" [active] [ref=f6e289] [cursor=pointer]
    - button [ref=f6e290] [cursor=pointer]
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
  14 |      await page.waitForTimeout(3000)
  15 |     await page.waitForLoadState('load')
  16 |     await page.locator('div[class="panel-heading ewGridUpperPanel"] span[class="glyphicon glyphicon-plus ewIcon"]').click()
  17 |      await page.getByRole('textbox', { name: "Supplier Name" }).fill('RamakrishnaReddy')
  18 |    await page.getByRole('textbox', { name: "Address" }).fill('Hyderabad')
  19 |    await page.getByRole('textbox', { name: "City" }).fill('Hyderabad')
  20 |    await page.getByRole('textbox', { name: "Country" }).fill('India')
  21 |    await page.getByRole('textbox', { name: "Contact Person" }).fill('RamakrishnaReddy')
  22 |    await page.getByRole('textbox', { name: "Phone Number" }).fill('1234567890')
  23 |    await page.getByRole('textbox', { name: "Email" }).fill('ramakrishna.reddy@example.com')
  24 |     await page.getByRole('textbox', { name: "Mobile Number" }).fill('9849017087')
  25 |     await page.getByRole('textbox', { name: "Notes" }).fill('This is a test note.')
  26 |     await page.getByRole('button', { name: "Add" }).click()
  27 |     await page.waitForTimeout(3000)
  28 |     await page.getByRole('button', { name: "OK!" }).click()
  29 |     await page.getByRole('link', { name: 'Suppliers' }).click() 
  30 |     await page.locator('span[class="glyphicon glyphicon-search ewIcon"]').click()
  31 |     await page.getByRole('textbox', { name: "Search" }).fill('Supplier-00000002711')
  32 |       await page.waitForTimeout(3000)
  33 |     await page.getByRole('button', { name: "Search" }).click()
  34 |      
  35 |     await page.locator('input[type="checkbox"]').nth(0).check()
  36 |     await expect(
  37 |     page.locator('input[type="checkbox"]').nth(1)).toBeChecked()
  38 |     
  39 |       await page.locator('button[class="dropdown-toggle btn btn-default btn-sm btn-sm"]').first().click()
  40 |        await page.waitForTimeout(3000)
  41 | await page.keyboard.press('ArrowDown')
  42 |   await page.waitForTimeout(3000)
  43 | await page.keyboard.press('Enter')
  44 |         await page.waitForTimeout(3000)
> 45 |         await page.getByRole('button', { name: "OK!" }).click()
     |                                                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  46 | })
```